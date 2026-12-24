import { useCallback, useEffect, useMemo, useState } from 'react'
import type { IIssue } from '../types/issue'

const STORAGE_KEY = 'gh-issues:bookmarks';

function loadBookmarks(): IIssue[]
{
	try
	{
		const raw = localStorage.getItem(STORAGE_KEY);
		const parsed: unknown = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed as IIssue[] : [];
	}
	catch { return []; }
}

export function useBookmarks()
{
	const [bookmarks, setBookmarks] = useState<IIssue[]>(loadBookmarks);

	useEffect(() =>
	{
		try
		{
			localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
		}
		catch(error)
		{
			console.error('Failed to save bookmarks', error);
		}
	}, [bookmarks]);

	const bookmarkedIds = useMemo(() =>
	{
		return new Set(bookmarks.map(b => b.id))
	}, [bookmarks]);

	const toggleBookmark = useCallback((issue: IIssue) =>
	{
		const cb = (prev: IIssue[]) =>
		{
			if(prev.some((b: IIssue) => b.id === issue.id))
				return prev.filter((b: IIssue) => b.id !== issue.id);
			else return [...prev, issue];
		}
		setBookmarks(cb);
	}, []);

	return { bookmarks, bookmarkedIds, toggleBookmark };
}