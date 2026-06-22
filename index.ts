import type { AstroIntegration } from 'astro';
export type { FormType } from './src/types.js'


type TndFormsOptions = {
	/**
	 * Default submit text
	 * @default 'Submit'
	 */
	submitCopy?: string;
	/**
	 * CSS class prefix for generated field classes
	 * @default 'astro-tnd-forms'
	 */
	prefix?: string;
  forms?: object;
};

export default function tndFormsIntegration(options?: TndFormsOptions): AstroIntegration {
	const submitCopy = options?.submitCopy
	const prefix = options?.prefix
  const forms = options?.forms || {}
	const userConfig = {submitCopy, prefix, forms}
	return {
		name: 'tnd-forms',
		hooks: {
			'astro:config:setup': async ({ config, updateConfig, addWatchFile }) => {
				const virtualModuleId = 'virtual:tnd-forms-config'
				const resolvedVirtualModuleId = '\0' + virtualModuleId
				updateConfig({
					vite: {
						plugins: [
							{
								name: 'tnd-forms-config',
								resolveId(id) {
										if (id === virtualModuleId) {
												return resolvedVirtualModuleId;
										}
								},
								load(id) {
										if (id === resolvedVirtualModuleId) {
												return `export default ${JSON.stringify(userConfig)}`;
										}
								},
							},
						],
						server: {
							watch: {
								ignored: ['!**/node_modules/@thenewdynamic/astro-forms/**']
							}
						}
					},
			});
			}
		}
	}
}