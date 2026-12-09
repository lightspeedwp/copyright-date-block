module.exports = {
	extends: ['@wordpress/stylelint-config'],
	ignoreFiles: [
		'build/**',
		'coverage/**',
		'node_modules/**',
		'playwright-reports/**',
		'vendor/**',
	],
	overrides: [
		{
			files: ['**/*.scss'],
			customSyntax: 'postcss-scss',
		},
	],
};
