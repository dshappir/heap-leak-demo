import js from '@eslint/js';
import prettier from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';

export default [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.node,
            },
        },
        plugins: {
            prettier,
        },
        rules: {
            ...prettierConfig.rules,
            'prettier/prettier': [
                'error',
                {
                    semi: true,
                    tabWidth: 4,
                    useTabs: false,
                    singleQuote: true,
                    printWidth: 100,
                    trailingComma: 'es5',
                    arrowParens: 'avoid',
                },
            ],
            // Disable all indentation rules - Prettier handles indentation
            indent: 'off',
            '@typescript-eslint/indent': 'off',
            'vue/script-indent': 'off',
        },
    },
];
