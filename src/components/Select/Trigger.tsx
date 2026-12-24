import useSelect from './context'

interface ITriggerProps
{
	label: string;
	className?: string;
	onToggleSelect?: (state: boolean) => void;
}

const BORDER_CLOSED = 'border-[1px] border-solid border-[#494b58] text-gray-500 hover:border-dashed hover:border-white hover:text-white';
const BORDER_OPEN = 'border-[1px] border-dashed border-white text-white';

export default function Trigger({ label, className = '', onToggleSelect }: ITriggerProps)
{
	const { open, setOpen, selected, multi } = useSelect();

	const handleClick = () =>
	{
		onToggleSelect?.(!open);
		setOpen(!open);
	};

	let triggerText = label;
	if(selected?.length && multi) triggerText = `${label} • ${selected.length}`;
	else if(selected?.length) triggerText = String(selected[0]);

	return (
		<button
			type = "button"
			onClick = {handleClick}
			className = {`${className} ${open ? BORDER_OPEN : BORDER_CLOSED} w-full min-w-0 p-[10px] outline-0 text-left truncate`}
			aria-haspopup = "listbox"
			aria-expanded = {open}
		>
			{triggerText}
		</button>
	);
}