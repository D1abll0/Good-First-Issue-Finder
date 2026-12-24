import { memo } from 'react'
import { Select, Trigger, Content, List, Option } from './Select'
import { BEST_MATCH_OPTIONS } from '../lib/bestMatch'

interface ISelectBestMatchProps
{
	value: string[];
	onChange: (values: string[]) => void;
};

const BestMatchItem = memo(function BestMatchItem({ label }: { label: string })
{
	return (
		<Option
			value = {label}
			className = "cursor-pointer select-none px-[3px] bg-[#5252523b] flex items-center hover:bg-white hover:text-black"
		>
			<span>{label}</span>
		</Option>
	);
});

export default function SelectBestMatch({ value, onChange }: ISelectBestMatchProps)
{
	return (
		<Select
			value = {value}
			onChange = {onChange}
			multi = {false}
			className = "w-full sm:w-[200px] h-max mt-[15px] bg-[#27293e]"
		>
			<Trigger label = "Best match" />
			<Content className = "max-h-[350px] flex flex-col overflow-hidden">
				<List>
					{BEST_MATCH_OPTIONS.map(option => (
						<BestMatchItem key = {option.label} label = {option.label} />
					))}
				</List>
			</Content>
		</Select>
	);
}