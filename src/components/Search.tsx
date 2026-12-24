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
			placeholder = "Search issues by keyword..."
			value = {value}
			onChange = {e => setValue(e.target.value)}
			className = "mt-7 outline-[0px] text-gray-500 bg-[#27293e] border border-[#494b58] w-full p-[10px] focus:text-white focus:border-white focus:border-dashed"
		/>
	);
}