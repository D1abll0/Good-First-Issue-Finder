export type TSortField = 'created' | 'updated' | 'comments';
export type TOrder = 'asc' | 'desc';

export interface IBestMatchOption
{
	label: string;
	sort?: TSortField;
	order?: TOrder;
};

export const BEST_MATCH_OPTIONS: readonly IBestMatchOption[] = [
	{ label: 'Best match' },
	{ label: 'Newest', sort: 'created', order: 'desc' },
	{ label: 'Oldest', sort: 'created', order: 'asc' },
	{ label: 'Recently updated', sort: 'updated', order: 'desc' },
	{ label: 'Most commented', sort: 'comments', order: 'desc' },
	{ label: 'Least commented', sort: 'comments', order: 'asc' },
];

export function getSortParams(selected: string[]): { sort?: TSortField; order?: TOrder }
{
	const option = BEST_MATCH_OPTIONS.find(o => o.label === selected[0]);
	return option?.sort ? { sort: option.sort, order: option.order } : {};
}