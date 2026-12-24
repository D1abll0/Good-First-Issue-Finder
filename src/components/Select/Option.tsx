import type { ReactNode } from 'react'
import useSelect from './context'

interface IOptionProps<T = string>
{
	value: T;
	children: ReactNode;
	className?: string;
};

export default function Option<T = string>({ value, children, className = '' }: IOptionProps<T>)
{
	const { selected, onSelect, multi } = useSelect<T>();
	const isSelected = selected.includes(value);

	return (
		<li
			role = "option"
			aria-selected = {isSelected}
			onClick = {() => onSelect(value)}
			className = {`${className} min-w-0 break-words ${isSelected ? 'text-red-500 hover:text-red-500' : 'text-white'} cursor-pointer select-none`}
		>
			{children}
			{ multi && <input type="checkbox" checked = {isSelected} readOnly className = "hidden"/> }
		</li>
	);
}