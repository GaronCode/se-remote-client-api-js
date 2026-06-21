import { defineConfig } from 'tsup';

export default defineConfig({
    entry: ['src/app/index.ts'],
    format: ['esm', 'cjs'],
    dts: { // todo: пока не пофиксят будет так (взял отсюда https://github.com/egoist/tsup/issues/1388)
        compilerOptions: {
            ignoreDeprecations: '6.0',
        },
    },
    splitting: false,
    sourcemap: true,
    clean: true,
    outDir: 'dist',
});