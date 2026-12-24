export interface IDateRange
{
	from: string;
	to: string;
};

export interface IDatePreset
{
	label: string;
	range: IDateRange;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const ANY_TIME: IDateRange = { from: '', to: '' };

export function toISODate(date: Date): string
{
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, '0');
	const d = String(date.getDate()).padStart(2, '0');
	return `${y}-${m}-${d}`;
}

export function daysAgo(days: number): string
{
	const date = new Date();
	date.setDate(date.getDate() - days);
	return toISODate(date);
}

export function buildPresets(): IDatePreset[]
{
	return [
		{ label: 'Any time', range: ANY_TIME },
		{ label: 'Today', range: { from: daysAgo(0), to: '' } },
		{ label: 'Last 7 days', range: { from: daysAgo(7), to: '' } },
		{ label: 'Last 30 days', range: { from: daysAgo(30), to: '' } },
		{ label: 'Last year', range: { from: daysAgo(365), to: '' } },
	];
}

export function isValidRange(range: IDateRange): boolean
{
	const { from, to } = range;
	if(from && !ISO_DATE.test(from)) return false;
	if(to && !ISO_DATE.test(to)) return false;
	if(from && to && from > to) return false;
	return true;
}

export function findPresetLabel(range: IDateRange, presets: IDatePreset[]): string | null
{
	const preset = presets.find(p => p.range.from === range.from && p.range.to === range.to);
	return preset ? preset.label : null;
}

export function formatRange(range: IDateRange): string
{
	return `${range.from || '...'} to ${range.to || '...'}`;
}
