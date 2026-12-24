import { createContext, useContext } from 'react'

export interface ISelectContext<T = string>
{
	selected: T[];
	setSelected(selected: T[]): void;
	open: boolean;
	setOpen(open: boolean): void;
	onSelect(value: T): void;
	multi: boolean;
};

const context = createContext<ISelectContext<unknown> | null>(null);
export const { Provider } = context;

export default function useSelect<T = string>(): ISelectContext<T>
{
	const ctx = useContext(context);
	if(!ctx) throw new Error('Select components should be used only inside <Select>');
	return ctx as ISelectContext<T>;
}