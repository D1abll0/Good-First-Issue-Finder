interface IToggleProps
{
	label?: string;
	option: string;
	onToggle: () => void;
};

export default function Toggle({ label = '', option, onToggle }: IToggleProps)
{
	return (
		<div className = 'group text-gray-500 hover:text-white cursor-pointer select-none' onClick = {onToggle}>
			{ label && <span>{label} </span> }
			<span className = "group-hover:underline">{option}</span>
		</div>
	);
}