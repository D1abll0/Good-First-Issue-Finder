import type { CSSProperties }  from 'react'
import type { ILabel } from '../types/issue'

export default function Label({ name, color }: ILabel )
{
	const style = {
		'--color': color,
		'--lite-color': 'color-mix(in srgb, var(--color), black 10%)',
		'--dark-bg': 'color-mix(in srgb, rgb(from var(--color) r g b / 18%), white 10%)',
	} as CSSProperties;
	return (
		<span
			style = {style}
			className="select-none inline-block text-xs px-2 rounded-full border transition-colors text-[var(--color)] border-[var(--color)] bg-[rgb(from_var(--color)_r_g_b_/_18%)] hover:text-[var(--lite-color)] hover:border-[var(--lite-color)] hover:bg-[var(--dark-bg)]"
		>
			{name}
		</span>
	);
}