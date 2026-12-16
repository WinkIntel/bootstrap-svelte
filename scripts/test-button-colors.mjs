import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { compileString } from 'sass';

// Separate TS programs share only the tarball install and the existing component contracts.
export async function testButtonColors(directory, name, run, mode) {
    const themed = mode === 'theme';
    const folder = themed ? 'theme' : 'src';
    const config = themed ? 'tsconfig.theme.json' : 'tsconfig.json';
    const write = (file, source) => writeFileSync(join(directory, folder, file), source);
    if (themed) {
        mkdirSync(join(directory, folder));
        writeFileSync(join(directory, config), JSON.stringify({ extends: './tsconfig.json', include: ['theme/**/*', 'src/type-contracts.ts'] }));
        write(
            'colors.d.ts',
            `import '${name}';
declare module '${name}' {
    interface ButtonThemeColors {
        brand: true;
        'brand-muted': true;
    }
}`
        );
    }

    write(
        'contracts.ts',
        `import type { AlertRootProps, BaseColorVariant, ButtonCheckRootProps, ButtonColorVariant, ButtonRootProps, ButtonThemeColors, Dropdown } from '${name}';
type Equal<A, B> = [A, B] extends [B, A] ? true : false;
type Assert<T extends true> = T;
type Stock = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
type DefaultButtons = Stock | \`outline-\${Stock}\` | 'link';
type Expected = DefaultButtons${themed ? " | 'brand' | 'outline-brand' | 'brand-muted' | 'outline-brand-muted'" : ''};
type Keys = Assert<Equal<keyof ButtonThemeColors, ${themed ? "'brand' | 'brand-muted'" : 'never'}>>;
type Variant = Assert<Equal<ButtonColorVariant, Expected>>;
type Props = Assert<Equal<ButtonRootProps['colorVariant'], Expected | undefined>>;
type Check = Assert<Equal<ButtonCheckRootProps['colorVariant'], DefaultButtons | undefined>>;
type Toggle = Assert<Equal<Dropdown.ToggleProps['colorVariant'], DefaultButtons | undefined>>;
type Base = Assert<Equal<BaseColorVariant, Stock>>;
type Alert = Assert<Equal<AlertRootProps['colorVariant'], Stock | 'none' | undefined>>;`
    );

    write(
        'Buttons.svelte',
        `<script lang="ts">
    import { Button } from '${name}';
</script>
<Button colorVariant="primary">Solid</Button>
<Button colorVariant="outline-primary">Outline</Button>
<Button colorVariant="link">Link</Button>
${
    themed
        ? `<Button colorVariant="brand">Brand</Button>
<Button href="/" colorVariant="outline-brand">Outline</Button>
<Button type="submit" value="Submit" colorVariant="brand-muted" />
<Button colorVariant="outline-brand-muted">Muted</Button>`
        : ''
}`
    );

    const check = ['exec', '--', 'svelte-check', '--tsconfig', config];
    run(check);
    checkRejectedColors(directory, name, folder, themed, check);
    await checkButtonStyles(directory, folder, themed, run);
}

function checkRejectedColors(directory, name, folder, themed, check) {
    const invalid = [
        ...(!themed ? ['<Button colorVariant="brand" />', '<Button colorVariant="outline-brand" />'] : []),
        '<Button colorVariant="brnad" />',
        '<Button colorVariant="outline-brnad" />',
        '<Button colorVariant="outline-link" />',
        '<ButtonCheck colorVariant="brand" />',
        '<ButtonCheck colorVariant="outline-brand" />',
        '<Dropdown.Toggle colorVariant="brand" />',
        '<Alert colorVariant="brand" />',
        '<Badge colorVariant="brand" />'
    ];
    const file = join(directory, folder, 'InvalidColors.svelte');
    writeFileSync(file, `<script lang="ts">import { Alert, Badge, Button, ButtonCheck, Dropdown } from '${name}';</script>\n${invalid.join('\n')}`);
    const result = spawnSync('npm', [...check, '--output', 'machine-verbose'], { cwd: directory, encoding: 'utf8' });
    const diagnostics = result.stdout + result.stderr;
    assert.equal(result.status, 1, diagnostics);
    // Each usage must fail on colorVariant itself. TS2820 adds a spelling suggestion to TS2322.
    const errors = [...result.stdout.matchAll(/^\d+ (\{.*\})$/gm)].map(([, json]) => JSON.parse(json)).filter((d) => d.type === 'ERROR');
    assert.equal(errors.length, invalid.length, diagnostics);
    for (const [i, usage] of invalid.entries()) {
        assert.ok(
            errors.some(
                (e) =>
                    e.filename.endsWith('InvalidColors.svelte') &&
                    e.start.line === i + 1 &&
                    [2322, 2820].includes(e.code) &&
                    e.start.character === usage.indexOf('colorVariant')
            ),
            usage + '\n' + diagnostics
        );
    }
    rmSync(file);
    console.log(`${folder}/InvalidColors.svelte rejected all ${invalid.length} invalid color usages`);
}

async function checkButtonStyles(directory, folder, themed, run) {
    writeFileSync(
        join(directory, folder, 'render.js'),
        `import { render } from 'svelte/server';
import Buttons from './Buttons.svelte';
export const html = render(Buttons).body;`
    );
    run(['exec', '--', 'vite', 'build', '--ssr', `${folder}/render.js`, '--outDir', folder + '-ssr']);
    const { html } = await import(pathToFileURL(join(directory, folder + '-ssr/render.js')));
    const markup = JSDOM.fragment(html);
    const custom = `@import "bootstrap/scss/functions";
@import "bootstrap/scss/variables";
$theme-colors: map-merge($theme-colors, ("brand": #663399, "brand-muted": #806699));`;
    const { css } = compileString(
        `${themed ? custom : ''}
@import "bootstrap/scss/bootstrap";`,
        { loadPaths: [join(directory, 'node_modules')] }
    );
    const stock = ['primary', 'outline-primary', 'link'];
    const extra = ['brand', 'outline-brand', 'brand-muted', 'outline-brand-muted'];
    for (const variant of [...stock, ...extra]) {
        const selector = '.btn-' + variant;
        const expected = themed || stock.includes(variant);
        assert.equal(css.includes('\n' + selector + ' {'), expected, selector);
        assert.equal(!!markup.querySelector('.btn' + selector), expected, html);
    }
    console.log(`${folder}/Buttons.svelte matched compiled Bootstrap selectors for ${(themed ? [...stock, ...extra] : stock).join(', ')}`);
}
