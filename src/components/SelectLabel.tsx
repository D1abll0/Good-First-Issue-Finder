import { memo } from 'react'
import { Select, Trigger, Content, List, Option } from './Select'

interface ISelectLabelProps
{
	labels: string[];
	value: string[];
	onChange: (values: string[]) => void;
};

const LabelItem = memo(function LabelItem({ label }: { label: string })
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

export default function SelectLabel({ labels, value, onChange }: ISelectLabelProps)
{
	return (
		<Select
			value = {value}
			onChange = {onChange}
			multi = {false}
			className = "w-full sm:w-[200px] h-max mt-[15px] bg-[#27293e]"
		>
			<Trigger label = "Label" />
			<Content className = "max-h-[350px] flex flex-col overflow-hidden">
				<List>
					{
						labels.map(label => (
							<LabelItem key = {label} label = {label} />
						))
					}
				</List>
			</Content>
		</Select>
	);
}