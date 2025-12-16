import tseslint from 'typescript-eslint';
import js from '@eslint/js';
import globals from 'globals';
import {defineConfig} from 'eslint/config';
import ts from '@typescript-eslint/eslint-plugin';
import prettier from 'eslint-plugin-prettier';
import tsParser from '@typescript-eslint/parser';

export default defineConfig([
    {
        ignores: [
            '**/config.ts',
            '**/server.ts',
            '**/errorHandler.ts',
            'node_modules/**',
            'dist/**',
            'build/**',
            'src/generated/**/*',
            'prisma/**/*',
        ],
    },
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
        plugins: {
            js: js,
            '@typescript-eslint': ts,
            prettier: prettier,
        },
        languageOptions: {
            parser: tsParser,
            globals: globals.node,
        },
    },
    tseslint.configs.recommended,
    {
        files: ['**/*.ts'],
        rules: {
            'no-console': ['error', {allow: ['error']}],
            'prefer-const': 'error',
            'no-var': 'error',
            eqeqeq: ['error', 'always'],
            'max-len': ['error', {code: 120}],
            'eol-last': ['error', 'always'],
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                    ignoreRestSiblings: true,
                },
            ],
        },
    },
]);
