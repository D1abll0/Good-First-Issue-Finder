import { useState, useMemo, useDeferredValue, memo } from 'react'
import { Select, Trigger, Content, List, Option, Search, Toggle } from './Select'

interface ISelectOrganizationProps
{
	organizations: string[];
	value: string[];
	onChange: (values: string[]) => void;
};

type TShowMode = 'all' | 'selected';
const SHOW_MODES: readonly TShowMode[] = ['all', 'selected'];

function nextOf<T>(items: readonly T[], current: T): T
{
	return items[(items.indexOf(current) + 1) % items.length];
}

const OrganizationItem = memo(function OrganizationItem({ organization }: { organization: string })
{
	return (
		<Option
			value = {organization}
			className = "cursor-pointer select-none px-[3px] bg-[#5252523b] flex items-center hover:bg-white hover:text-black"
		>
			<span>{organization}</span>
		</Option>
	);
});

export default function SelectOrganization({ organizations, value, onChange }: ISelectOrganizationProps)
{
	const [search, setSearch] = useState('');
	const deferredSearch = useDeferredValue(search);

	const [showMode, setShowMode] = useState<TShowMode>('all');
	const handleShowMode = () => setShowMode(m => nextOf(SHOW_MODES, m));

	const selectedSet = useMemo(() => new Set(value), [value]);

	const visibleOrganizations = useMemo(() =>
	{
		const q = deferredSearch.trim().toLowerCase();
		const base = showMode == 'selected' ? organizations.filter(organization => selectedSet.has(organization)) : organizations;
		return q ? base.filter(organization => organization.toLowerCase().includes(q)) : base;;
	}, [deferredSearch, organizations, selectedSet, showMode]);

	return (
		<Select
			value = {value}
			onChange = {onChange}
			multi = {false}
			className = "w-full sm:w-[200px] h-max mt-[15px] bg-[#27293e]"
		>
			<Trigger label = "Organization" />
			<Content className = "max-h-[350px] flex flex-col overflow-hidden">
				<Search value = {search} setValue = {setSearch}/>
				
				<Toggle label = "show" option = {showMode} onToggle = {handleShowMode} />

				<List scrollProgressStatus = 'progress'>
					{!visibleOrganizations.length && <li className = "px-[3px] text-center text-gray-500 select-none">Nothing</li>}
					{
						visibleOrganizations.map(organization => (
							<OrganizationItem key = {organization} organization = {organization} />
						))
					}
				</List>
			</Content>
		</Select>
	);
}