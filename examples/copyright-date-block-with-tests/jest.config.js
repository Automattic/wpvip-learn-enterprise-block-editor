// wp-scripts 37 no longer supplies Jest defaults (test-unit-js now runs
// Vitest), so this example keeps its existing Jest suite via test-unit-jest.
module.exports = {
	testEnvironment: 'jsdom',
	testMatch: [ '<rootDir>/test/unit/**/*.test.js' ],
	// uuid and marked ship ESM only; let babel-jest transform it.
	transformIgnorePatterns: [ '/node_modules/(?!(uuid|marked)/)' ],
	transform: {
		'\\.[jt]sx?$': [
			'babel-jest',
			{ presets: [ '@wordpress/babel-preset-default' ] },
		],
	},
};
