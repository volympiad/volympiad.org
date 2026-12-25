/** The names of the tokens for Tailwind 3: `theme: { extend }` and `corePlugins: { container: false }`. */
const token = (name) =>
	`color-mix(in srgb, var(--${name}) calc(<alpha-value> * 100%), transparent)`;
const pair = (name) => ({ DEFAULT: token(name), foreground: token(`${name}-foreground`) });

export const extend = {
	colors: {
		...Object.fromEntries(
			[
				'background',
				'foreground',
				'border',
				'input',
				'ring',
				'success',
				'warning',
				'destructive',
				'red',
				'blue',
				'yellow',
				'site'
			].map((name) => [name, token(name)])
		),
		...Object.fromEntries(
			['primary', 'secondary', 'muted', 'accent', 'popover'].map((name) => [name, pair(name)])
		)
	},
	borderRadius: { sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0' },
	fontFamily: {
		sans: ['geist-sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
		title: ['Libre Caslon Text', 'Caslon Text Fallback', 'Georgia', 'serif'],
		display: ['Libre Caslon Display', 'Caslon Display Fallback', 'Times New Roman', 'serif'],
		math: ['New CM', 'Latin Modern Roman', 'Computer Modern', 'Georgia', 'serif']
	}
};
