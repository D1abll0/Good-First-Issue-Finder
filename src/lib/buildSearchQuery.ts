import { isValidRange, type IDateRange } from './dateRange'

export type TSort = 'match' | 'created' | 'updated' | 'comments';
export type TOrder = 'asc' | 'desc';

export interface IIssueFilters
{
	languages: string[];
	excludeLanguages: string[];
	labels: string[];
	orgs: string[];
	text: string;
	created: IDateRange;
};

const BASE_QUALIFIERS = ['is:issue', 'is:open', 'no:assignee'];

function cleanValue(value: string): string
{
	return value.replace(/"/g, '').replace(/\s+/g, ' ').trim();
}

function quoted(value: string): string
{
	return `"${cleanValue(value)}"`;
}

function createdQualified(range: IDateRange): string | null
{
	if(!isValidRange(range)) return null;
	if(range.from && range.to) return `created:${range.from}..${range.to}`;
	if(range.from) return `created:>=${range.from}`;
	if(range.to) return `created:<=${range.to}`;
	return null;
}

export default function buildSearchQuery(filters: IIssueFilters): string
{
	const params = [...BASE_QUALIFIERS];

	for(const language of filters.languages)
		params.push(`language:${quoted(language)}`);

	for(const language of filters.excludeLanguages)
		params.push(`language:${quoted(language)}`);

	for(const label of filters.labels)
		params.push(`label:${quoted(label)}`);

	for(const org of filters.orgs)
		params.push(`org:${quoted(org)}`);

	const created = createdQualified(filters.created);
	if(created) params.push(created);

	const text = cleanValue(filters.text);
	if(text) params.push(text);

	return params.join(' ');
}