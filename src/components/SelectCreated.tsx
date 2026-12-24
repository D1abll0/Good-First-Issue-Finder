import { memo } from 'react'
import { Select, Trigger, Content, List, Option } from './Select'
import { buildPresets, findPresetLabel, formatRange, isValidRange, ANY_TIME, type IDateRange } from '../lib/dateRange'

interface ISelectCreatedProps
{
	value: IDateRange;
	onChange: (range: IDateRange) => void;
};

const STYLE_DATE_INPUT = "bg-[#27293e] text-white border border-[#494b58] p-[4px] outline-0";

const Item = memo(function Item({ label }: { label: string })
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

export default function SelectCreated({ value, onChange }: ISelectCreatedProps)
{
	const presets = buildPresets();
	const activeLabel = findPresetLabel(value, presets) ?? formatRange(value);
	const valid = isValidRange(value);

	const handleSelect = (values: string[]) =>
	{
		const preset = presets.find(p => p.label === values[0]);
		onChange(preset ? preset.range : ANY_TIME);
	};

	return (
		<Select
			value = {[activeLabel]}
			onChange = {handleSelect}
			multi = {false}
			className = "w-full sm:w-[200px] h-max mt-[15px] bg-[#27293e]"
		>
			<Trigger label = "Created" />
			<Content className = "max-h-[350px] flex flex-col overflow-hidden">
				<List>
					{
						presets.map(preset => (
							<Item key = {preset.label} label = {preset.label} />
						))
					}
				</List>

				<div className = "flex flex-col gap-1 mt-[5px] text-gray-500 text-sm">
					<label className = "flex flex-col grow gap-[2px]">
						<span>from</span>
						<input
							type="date"
							value = {value.from}
							max = {value.to || undefined}
							onChange = {e => onChange({ ...value, from: e.target.value })}
							className = {STYLE_DATE_INPUT}
						/>
					</label>
					<label className = "flex flex-col grow gap-[2px]">
						<span>to</span>
						<input
							type="date"
							value = {value.to}
							max = {value.from || undefined}
							onChange = {e => onChange({ ...value, to: e.target.value })}
							className = {STYLE_DATE_INPUT}
						/>
					</label>
				</div>

				{!valid && <p className = "text-red-500 text-sm mt-[5px]">«from» must be before «to»</p>}
			</Content>
		</Select>
	);
}