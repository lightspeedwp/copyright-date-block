// ESLint flat config based on the WordPress coding standards.
import wordpress from '@wordpress/eslint-plugin';

export default [
	...wordpress.configs.recommended,
	{
		files: [
			'tests/**/*.test.{js,jsx,ts,tsx}',
			'src/**/*.test.{js,jsx,ts,tsx}',
		],
		languageOptions: {
			globals: {
				afterAll: 'readonly',
				afterEach: 'readonly',
				beforeAll: 'readonly',
				beforeEach: 'readonly',
				describe: 'readonly',
				expect: 'readonly',
				it: 'readonly',
				jest: 'readonly',
			},
		},
	},
	{
		files: ['bin/**/*.js', '.github/agents/**/*.js'],
		rules: {
			'no-console': 'off',
		},
	},
	{
		ignores: [
			'build/**',
			'coverage/**',
			'node_modules/**',
			'playwright-reports/**',
			'vendor/**',
		],
	},
];
