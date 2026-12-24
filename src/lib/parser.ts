export interface ILanguageInfo
{
	type?: string;
	color?: string;
};

export default function parseLanguages(text: string): Record<string, ILanguageInfo>
{
	const source = text.split(/\r?\n/);
	const result: Record<string, ILanguageInfo> = {};
	const data: ILanguageInfo = {};
	let lang: string | null = null;

	const regexValue = /:\s*"?([^"\r\n]+)"?/;

	for(let i = 0; i < source.length; i++)
	{
		const line = source[i].trim();
		const indent = source[i].length - source[i].trimStart().length;

		if(!indent && lang !== null)
		{
			result[lang] = {...data};
			lang = null;
			delete data.type;
			delete data.color;
		}

		if(!line || line.startsWith('#') || line === '---') continue;

		if(!indent) lang = line.replace(/:$/, '');
		else if(lang !== null)
		{
			if(line.split(': ')[0] === 'type') data.type = line.match(regexValue)?.[1];
			if(line.split(': ')[0] === 'color') data.color = line.match(regexValue)?.[1];
		}
	}

	if(lang !== null) result[lang] = {...data};

	return result;
}