import assert from 'node:assert/strict';
import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { compileString } from 'sass';

// Independent TS programs share one clean install of the tarball. Never include two augmentations together.
export async function testSassMaps(directory, run) {
    cpSync(new URL('./sass-maps/', import.meta.url), join(directory, 'maps'), { recursive: true });
    for (const mode of [
        'stock',
        'add',
        'replace',
        'mixed',
        'same-names',
        'invalid',
        'invalid-breakpoint',
        'invalid-zero-key',
        'invalid-zero-union'
    ]) {
        const folder = `maps/${mode}`;
        const config = `tsconfig.${mode}.json`;
        writeFileSync(join(directory, config), JSON.stringify({ extends: './tsconfig.json', include: [folder + '/**/*'] }));
        run(['exec', '--', 'svelte-check', '--tsconfig', config]);
        if (mode === 'mixed' || mode.startsWith('invalid')) continue;

        writeFileSync(
            join(directory, folder, 'render.js'),
            `
import { render } from 'svelte/server';
import App from './App.svelte';
export const html = render(App).body;`
        );
        run(['exec', '--', 'vite', 'build', '--ssr', folder + '/render.js', '--outDir', mode + '-ssr']);
        const { html } = await import(pathToFileURL(join(directory, mode + '-ssr/render.js')));
        const markup = JSDOM.fragment(html);
        const read = (file) => readFileSync(join(directory, folder, file), 'utf8');
        const { css } = compileString(read('theme.scss'), { loadPaths: [join(directory, 'node_modules')] });
        const { window } = new JSDOM('<style>' + css + '</style>');
        const rules = [...styleRules(window.document.styleSheets[0].cssRules)];
        const classes = new Set(rules.flatMap(({ selectorText }) => [...selectorText.matchAll(/\.([\w-]+)/g)].map((match) => match[1])));
        const { expected, absent } = JSON.parse(read('classes.json'));
        for (const name of [...expected, ...absent]) {
            const present = expected.includes(name);
            assert.equal(classes.has(name), present, `${mode} Bootstrap selector .${name}`);
            assert.equal(!!markup.querySelector('.' + name), present, `${mode} .${name} in ${html}`);
            if (present && name.startsWith('offcanvas-')) {
                const minWidth = { add: 1600, replace: 480, 'same-names': 480 }[mode];
                assert.ok(
                    rules.some((rule) => rule.selectorText === '.' + name && rule.parentRule?.conditionText === `(min-width: ${minWidth}px)`),
                    `${mode} .${name} at min-width: ${minWidth}px`
                );
            }
            if (present && name.startsWith('modal-fullscreen-')) {
                const maxWidth = { stock: 575.98, add: 1599.98, replace: 939.98 }[mode];
                const rule = rules.find((rule) => rule.selectorText === '.' + name);
                assert.equal(rule?.parentRule?.conditionText, `(max-width: ${maxWidth}px)`, name);
            }
        }
        if (mode !== 'add') assert.equal(markup.querySelector('#zero')?.className, 'modal-dialog', mode);
        if (mode === 'add' || mode === 'replace') checkColorVariables(rules, mode === 'add' ? 'brand' : 'ocean');
        if (mode === 'add') {
            for (const selector of [
                'label.btn-outline-brand',
                '.dropdown-toggle.btn-brand',
                '.placeholder.bg-brand',
                '.progress-bar.bg-brand',
                '.navbar.bg-brand'
            ]) {
                assert.ok(markup.querySelector(selector), selector);
            }
        }
        window.close();
        console.log(`${mode} matched ${expected.length} rendered classes and excluded ${absent.length} missing selectors`);
    }
}

function* styleRules(rules) {
    for (const rule of rules) {
        if (rule.selectorText) yield rule;
        if (rule.cssRules) yield* styleRules(rule.cssRules);
    }
}

// A generated modifier can still point at missing companion variables.
function checkColorVariables(rules, color) {
    const root = rules.find((rule) => rule.selectorText.includes(':root')).style;
    const alert = rules.find((rule) => rule.selectorText === '.alert-' + color).style;
    const item = rules.find((rule) => rule.selectorText === '.list-group-item-' + color).style;
    for (const [suffix, property, value] of [
        ['text-emphasis', 'color', '#241438'],
        ['bg-subtle', 'bg', '#eee8ff'],
        ['border-subtle', 'border-color', '#c9b7ef']
    ]) {
        const variable = `--bs-${color}-${suffix}`;
        assert.equal(root.getPropertyValue(variable), value);
        assert.equal(alert.getPropertyValue('--bs-alert-' + property), `var(${variable})`);
        assert.equal(item.getPropertyValue('--bs-list-group-' + property), `var(${variable})`);
    }
}
