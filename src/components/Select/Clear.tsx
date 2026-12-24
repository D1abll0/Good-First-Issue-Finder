interface IClearProps
{
	count: number;
	clear: () => void;
};

export default function Clear({ count, clear }: IClearProps)
{
	return (
		<button
			type = "button"
			onClick = {clear}
			disabled = {!count}
			className = {`shrink-0 ${!count ? 'text-gray-600' : 'text-gray-500 hover:text-white cursor-pointer'}`}
		>
			{count ? `clear (${count})` : 'clear'}
		</button>
	);
}