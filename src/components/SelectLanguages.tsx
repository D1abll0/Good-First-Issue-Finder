import { useState, useMemo, useDeferredValue, memo, type CSSProperties } from 'react'
import { Select, Trigger, Content, List, Option, Search, Toggle, Clear } from './Select'

type TShowMode = 'all' | 'selected';
export type TSelectionMode = 'include' | 'exclude';

export interface ILanguage
{
	name: string;
	color: string;
};

export interface ISelectLanguagesProps
{
	languages: ILanguage[];
	value: string[];
	onChange: (values: string[]) => void;
	onToggleMode?: (mode: TSelectionMode) => void;
};

const SHOW_MODES: readonly TShowMode[] = ['all', 'selected'];
const SELECTION_MODES: readonly TSelectionMode[] = ['include', 'exclude'];

function nextOf<T>(items: readonly T[], current: T): T
{
	return items[(items.indexOf(current) + 1) % items.length];
}

const LanguageItem = memo(function LanguageItem({ language }: { language: ILanguage })
{
	return (
		<Option
			value = {language.name}
			className = "cursor-pointer select-none px-[3px] bg-[#5252523b] flex items-center hover:bg-white hover:text-black"
		>
			<span
				style = {{ '--marker-color': language.color } as CSSProperties}
				className = "flex items-center gap-1 before:content-[''] before:block before:w-[7px] before:h-[7px] before:rounded-full before:bg-[var(--marker-color)] before:shrink-0"
			>
				{language.name}
			</span>
		</Option>
	);
});

export default function SelectLanguages({ languages, value, onChange, onToggleMode }: ISelectLanguagesProps)
{
	const [search, setSearch] = useState('');
	const deferredSearch = useDeferredValue(search);

	const [showMode, setShowMode] = useState<TShowMode>('all');
	const [selectionMode, setSelectionMode] = useState<TSelectionMode>('include');
	
	const handleShowMode = () => setShowMode(m => nextOf(SHOW_MODES, m));
	
	const handleSelectionMode = () =>
	{
		const nextMode = nextOf(SELECTION_MODES, selectionMode);
		setSelectionMode(nextMode);
		onToggleMode?.(nextMode);
	};

	const indexed = useMemo(() => 
	{
		return languages.map(language => ({ language, key: language.name.toLowerCase() }));
	}, [languages]);

	const selectedSet = useMemo(() => new Set(value), [value]);

	const visibleLanguages = useMemo(() =>
	{
		const q = deferredSearch.trim().toLowerCase();
		const base = showMode == 'selected' ? indexed.filter(x => selectedSet.has(x.language.name)) : indexed;
		const filtered = q ? base.filter(x => x.key.includes(q)) : base;
		return filtered.map(x => x.language);
	}, [deferredSearch, indexed, selectedSet, showMode]);

	const clearAll = () => onChange([]);

	return (
		<Select
			value = {value}
			onChange = {onChange}
			multi = {true}
			className = "w-full sm:w-[200px] h-max mt-[15px] bg-[#27293e]"
		>
			<Trigger label = "Language" />
			<Content className = "max-h-[350px] flex flex-col overflow-hidden">
				<Search value = {search} setValue = {setSearch}/>

				<Toggle label = "selection mode:" option = {selectionMode} onToggle = {handleSelectionMode} />
				
				<div className = "flex justify-between">
					<Toggle label = "show" option = {showMode} onToggle = {handleShowMode} />
					<Clear count = {value.length} clear = {clearAll}/>
				</div>

				<List scrollProgressStatus = 'progress'>
					{ !visibleLanguages.length && <li className = "px-[3px] text-center text-gray-500 select-none">Nothing</li> }
					{
						visibleLanguages.map(language => (
							<LanguageItem key = {language.name} language = {language} />
						))
					}
				</List>
			</Content>
		</Select>
	);
}