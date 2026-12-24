interface ISearchProps
{
	value: string;
	setValue: (value: string) => void;
};

export default function Search({ value, setValue }: ISearchProps)
{
	return (
		<input
			type = "text"
			placeholder = "Search..."
			value = {value}
			onChange = {e => setValue(e.target.value)}
			className = "grow shrink min-w-0 mb-[5px] outline-0 text-white"
		/>
	);
}