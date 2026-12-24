import { useState, useEffect, useRef, type ReactNode } from 'react'
import { Provider } from './context'

interface ISelectProps<T = string>
{
	children: ReactNode;
	value? :T[];
	onChange?: (value: T[]) => void;
	className?: string;
	multi?: boolean;
};

export default function Select<T = string>({ children, value, onChange, className = "", multi = false }: ISelectProps<T>)
{
	const [open, setOpen] = useState(false);
	const [innerSelected, setInnerSelected] = useState<T[]>([]);

	const isControlled = value !== undefined;
	const selected = isControlled ? value : innerSelected;

	const rootRef = useRef<HTMLDivElement>(null);

	useEffect(() =>
	{
		if(!open) return;

		const handleMouseDown = (e: MouseEvent) =>
		{
			if(rootRef.current && !rootRef.current.contains(e.target as Node))
				setOpen(false);
		};

		document.addEventListener('mousedown', handleMouseDown);
		return () => document.removeEventListener('mousedown', handleMouseDown);
	}, [open]);

	const setSelected = (next: T[]) =>
	{
		if(!isControlled) setInnerSelected(next);
		onChange?.(next);
	};

	const onSelect = (item: T) =>
	{
		let next: T[];

		if(!multi)
		{
			if(!selected.includes(item))
			{
				next = [item];
				setOpen(false);
			}
			else next = [];
		}
		else if (selected.includes(item)) next = selected.filter(i => i != item);
		else next = [...selected, item];

		setSelected(next);
	};

	return (
		<Provider
			value = { {open, setOpen, selected, setSelected, onSelect, multi} }
		>
			<div ref = {rootRef} className = {`${className} relative min-w-0`}>
				{children}
			</div>
		</Provider>
	);
}