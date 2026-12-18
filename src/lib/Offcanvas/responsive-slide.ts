import { noop } from '$lib/common/noop.js';

// CSS repeats shorter timing lists and uses the last property matching transform.
function timeAt(list: string, index: number): number {
    const times = list.split(',');
    const time = times[index % times.length]!.trim();
    return (parseFloat(time) || 0) * (time.endsWith('ms') ? 1 : 1000);
}

function cssDuration(panel: Element): number {
    const { transitionProperty, transitionDuration, transitionDelay } = getComputedStyle(panel);
    const properties = (transitionProperty || 'all').split(',');
    for (let i = properties.length - 1; i >= 0; i--) {
        const property = properties[i]?.trim();
        if (property === 'transform' || property === 'all') {
            return Math.max(0, timeAt(transitionDuration, i) + timeAt(transitionDelay, i));
        }
    }
    return 0;
}

function inspectTransform<T>(panel: Element, read: (slide: Animation) => T): T | undefined {
    try {
        const slide = panel.getAnimations?.().find((animation) => 'transitionProperty' in animation && animation.transitionProperty === 'transform');
        if (slide) return read(slide);
    } catch {
        // Partial Web Animations implementations can fail during enumeration or inspection.
    }
    return undefined;
}

export function slideDuration(panel: Element): number {
    // Browsers can shorten a reversing transition based on the distance already travelled.
    const end = inspectTransform(panel, (slide) => slide.effect?.getComputedTiming?.().endTime);
    return typeof end === 'number' && Number.isFinite(end) ? end : cssDuration(panel);
}

export function waitForSlide(panel: HTMLElement, signal: AbortSignal): Promise<void> {
    const finished = inspectTransform(panel, (slide) => slide.finished?.then(noop, noop));
    if (finished) return finished;

    const duration = cssDuration(panel);
    if (!duration) return Promise.resolve();
    return new Promise((resolve) => {
        function finish() {
            clearTimeout(timer);
            signal.removeEventListener('abort', finish);
            panel.removeEventListener('transitionend', onTransition);
            panel.removeEventListener('transitioncancel', onTransition);
            resolve();
        }
        function onTransition(event: TransitionEvent) {
            if (event.target === panel && event.propertyName === 'transform' && !event.pseudoElement) finish();
        }
        // A declared transition need not run (e.g. no change in computed transform).
        const timer = setTimeout(finish, duration + 50);
        signal.addEventListener('abort', finish);
        panel.addEventListener('transitionend', onTransition);
        panel.addEventListener('transitioncancel', onTransition);
    });
}
