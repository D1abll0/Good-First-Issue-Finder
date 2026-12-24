import type { TSort, TOrder, IIssueFilters } from '../lib/buildSearchQuery'
import buildSearchQuery from '../lib/buildSearchQuery'
import { repoFromUrl } from '../lib/repoFromUrl'
import { searchIssueResponseSchema, searchOrganizationResponseSchema, type TIssueDto } from './schemas';
import parseLanguages from '../lib/parser'
import type { IIssue, ILabel } from '../types/issue'

export interface ISearchParams
{
	filters: IIssueFilters;
	sort?: TSort;
	order?: TOrder;
	perPage: number;
	page: number;
};

export interface ISearchPage
{
	items: IIssue[];
	totalCount: number;
	incomplete: boolean;
	nextPage: number | null;
}

export interface ILanguage
{
	name: string;
	type?: string;
	color: string;
}

const SEARCH_URL = 'https://api.github.com/search/issues';
const ORGANIZATIONS_URL = 'https://api.github.com/search/users?q=type:org&sort=followers&per_page=100';
const LANGUAGES_URL = 'https://raw.githubusercontent.com/github-linguist/linguist/refs/heads/main/lib/linguist/languages.yml';

const MAX_PER_PAGE = 100;
const DEFAULT_COLOR = '#666';

function toIssue(item: TIssueDto): IIssue | null
{
	const repoName = repoFromUrl(item.repository_url);
	if(!repoName) return null;

	const labels: ILabel[] = [];
	for(const label of item.labels)
		labels.push({
			name: label.name,
			color: label.color ? `#${label.color}` : DEFAULT_COLOR
		});

	return {
		id: item.id,
		repoName,
		repoLink: `https://github.com/${repoName}`,
		issueTitle: item.title,
		issueLink: item.html_url,
		issueNumber: item.number,
		labels,
		createdAt: item.created_at,
		commentCount: item.comments
	};
}

export async function fetchIssues(params: ISearchParams): Promise<ISearchPage>
{
	const perPage = Math.min(params.perPage, MAX_PER_PAGE);

	const searchParams = new URLSearchParams({
		q: buildSearchQuery(params.filters),
		per_page: String(params.perPage),
		page: String(params.page)
	});

	if(params.sort)
	{
		searchParams.set('sort', params.sort);
		searchParams.set('order', params.order ?? 'desc');
	}

	const response = await fetch(`${SEARCH_URL}?${searchParams}`);
	if(!response.ok) throw new Error(`[API Error]: ${response.status} ${response.statusText}`);

	const rawData = await response.json();
	const parsed = searchIssueResponseSchema.safeParse(rawData);
	if(!parsed.success) throw new Error('[Validation Error]');

	const items: IIssue[] = [];
	for(const item of parsed.data.items)
	{
		const issue = toIssue(item);
		if(issue) items.push(issue);
	}

	return {
		items,
		totalCount: parsed.data.total_count,
		incomplete: parsed.data.incomplete_results,
		nextPage: params.page * perPage < parsed.data.total_count ? params.page + 1 : null
	};
}

export async function fetchOrganizations(): Promise<string[]>
{
	const response = await fetch(ORGANIZATIONS_URL);
	if(!response.ok) throw new Error(`[API Error]: ${response.status} ${response.statusText}`);

	const rawData = await response.json();
	const parsed = searchOrganizationResponseSchema.safeParse(rawData);
	if(!parsed.success) throw new Error('[Validation Error]');

	const organizations: string[] = [];
	for(const item of parsed.data.items)
		if(item.login) organizations.push(item.login);
	
	return organizations;
}

export async function fetchLanguages(): Promise<ILanguage[]>
{
	const response = await fetch(LANGUAGES_URL);
	if(!response.ok) throw new Error(`[API Error]: ${response.status} ${response.statusText}`);

	const rawData = await response.text();
	const result = parseLanguages(rawData);

	const languages: ILanguage[] = [];
	for(const language in result)
	{
		// if(result[language].type != 'programming') continue;
		languages.push(
		{
			name: language,
			type: result[language].type,
			color: result[language]?.color ?? DEFAULT_COLOR
		});
	}

	return languages;
}