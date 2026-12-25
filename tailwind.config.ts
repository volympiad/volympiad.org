import type { Config } from 'tailwindcss';
import { extend } from './tailwind.theme.js';

const config: Config = {
	darkMode: 'class',
	content: ['./src/**/*.{html,svelte,ts}'],
	corePlugins: { container: false },
	theme: { extend }
};

export default config;
