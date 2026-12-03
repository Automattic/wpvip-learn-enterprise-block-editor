const wordpress = require( '@wordpress/eslint-plugin' );
const jest = require( 'eslint-plugin-jest' );

module.exports = [
	...wordpress.configs[ 'recommended-with-formatting' ],
	{
		ignores: [ '**/build/**', '**/node_modules/**', '**/vendor/**' ],
	},
	{
		// Each examples/* folder is an independently dependency-managed
		// mini-project with its own package.json, so import resolution
		// against the root package.json doesn't apply here.
		files: [ 'examples/**/*.js' ],
		rules: {
			'import/no-unresolved': 'off',
			'import/no-extraneous-dependencies': 'off',
		},
	},
	{
		files: [ 'examples/copyright-date-block-with-tests/test/unit/**/*.js' ],
		...jest.configs[ 'flat/recommended' ],
		settings: {
			// wp-scripts bundles Jest internally rather than exposing it as
			// a resolvable top-level dependency, so auto-detection fails.
			jest: { version: 29 },
		},
	},
];
