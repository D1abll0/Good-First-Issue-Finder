export interface IFormattedTime
{
	text: string;
	isRelative: boolean;
}

const DATE_OPTIONS: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };

export function formatTime(time: string): IFormattedTime
{
	const date = new Date(time);
	const now = new Date();

	if(Number.isNaN(date.getTime()))
		return { text: 'unknown date', isRelative: false };

	const isToday = date.getDate() == now.getDate() && date.getMonth() == now.getMonth() && date.getFullYear() == now.getFullYear();
	if(isToday)
	{
		const minutes = Math.floor((now.getTime() - date.getTime()) / 60_000);

		if(minutes < 1) return { text: 'now', isRelative: true };
		if(minutes < 60) return { text: `${minutes}m ago`, isRelative: true };
		return { text: `${Math.floor(minutes / 60)}h ago`, isRelative: true };
	}

	return {
		text: date.toLocaleDateString('en-US', DATE_OPTIONS).replace(',', ''),
		isRelative: false
	}
}

export function formatCount(count: number): string
{
	if(count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
	if(count >= 1_000) return `${(count / 1_000).toFixed(1)}k`;
	return String(count);
}