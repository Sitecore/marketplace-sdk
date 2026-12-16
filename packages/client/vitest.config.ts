import { defineConfig } from 'vitest/config';
import pkg from './package.json';

export default defineConfig({
    // The version this SDK reports in the handshake (src/version.ts).
    define: { __CLIENT_SDK_VERSION__: JSON.stringify(pkg.version) },
    test: {
        globals: true,
        environment: 'jsdom',
        include: ['src/**/*.test.ts', 'src/**/*.spec.ts'],
        coverage: {
            provider: 'v8',
            reporter: ['text', 'lcov'],
            include: ['src/**/*.ts'],
            exclude: ['src/index.ts']
        },
        watch: false,
        setupFiles: 'vitest.setup.ts',
        // Type-level tests (*.test-d.ts) run through tsc, so a broken public type fails CI.
        typecheck: {
            enabled: true,
            include: ['src/__tests__/**/*.test-d.ts'],
            tsconfig: './tsconfig.test.json',
        },
    },
});
