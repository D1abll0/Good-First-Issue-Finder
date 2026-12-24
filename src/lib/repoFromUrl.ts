export function repoFromUrl(url: string): string | null
{
	const match = /\/repos\/([^/]+\/[^/]+)\/?$/.exec(url);
	return match === null ? null : match[1];
}