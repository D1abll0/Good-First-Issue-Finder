import { useState, useEffect, useMemo } from 'react'
import { fetchIssues, fetchOrganizations, fetchLanguages, type ISearchPage } from './api/githubAPI'
import type { IIssueFilters } from './lib/buildSearchQuery'
import { ANY_TIME, type IDateRange } from './lib/dateRange'
import type { IIssue } from './types/issue'
import { useBookmarks } from './hooks/useBookmarks'
import { useDebouncedValue } from './hooks/useDebouncedValue'

import Search from './components/Search'
import Card from './components/Card'
import CardSkeleton from './components/CardSkeleton'
import SelectLanguages, { type ILanguage, type TSelectionMode } from './components/SelectLanguages'
import SelectOrganization from './components/SelectOrganization'
import SelectLabel from './components/SelectLabel'
import SelectBestMatch from './components/SelectBestMatch'
import { getSortParams } from './lib/bestMatch';
import SelectCreated from './components/SelectCreated'

type TView = 'search' | 'bookmarks';

const LABELS = ['good first issue', 'difficulty:easy', 'help wanted'];
const DEBOUNCE_MS = 500;
const PER_PAGE = 100;
const SKELETONCARD_COUNT = 6;

export default function App()
{
	const [view, setView] = useState<TView>('search');
	const { bookmarks, bookmarkedIds, toggleBookmark } = useBookmarks();

	const [languages, setLanguages] = useState<ILanguage[]>([]);
	const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
	const [languageMode, setLanguageMode] = useState<TSelectionMode>('include');

	const [organizations, setOrganizations] = useState<string[]>([]);
	const [selectedOrganizations, setSelectedOrganizations] = useState<string[]>([]);

	const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
	const [selectedBestMatch, setSelectedBestMatch] = useState<string[]>([]);
	const [created, setCreated] = useState<IDateRange>(ANY_TIME);

	const [search, setSearch] = useState('');
	const debouncedSearch = useDebouncedValue(search.trim(), DEBOUNCE_MS);
	const debouncedCreated = useDebouncedValue(created, DEBOUNCE_MS);

	const [issues, setIssues] = useState<IIssue[]>([]);

	useEffect(() =>
	{
		fetchOrganizations().then(setOrganizations).catch(console.error);
		fetchLanguages().then(setLanguages).catch(console.error);
	}, []);

	const filters = useMemo<IIssueFilters>(() => ({
		languages: languageMode === 'include' ? selectedLanguages : [],
		excludeLanguages: languageMode === 'exclude' ? selectedLanguages : [],
		labels: selectedLabels,
		orgs: selectedOrganizations,
		text: debouncedSearch,
		created: debouncedCreated
	}), [languageMode, selectedLanguages, selectedLabels, selectedOrganizations, debouncedSearch, debouncedCreated]);

	const sortParams = useMemo(() => getSortParams(selectedBestMatch), [selectedBestMatch]);

	const requestKey = useMemo(() =>
	{
		return JSON.stringify({ filters, sortParams })
	}, [filters, sortParams]);

	const [status, setStatus] = useState<{ key: string; error: string | null } | null>(null);

	const loading = status?.key !== requestKey;
	const error = status?.key === requestKey ? status.error : null;

	useEffect(() =>
	{
		let ignore = false;

		const data = {
			filters,
			...sortParams,
			perPage: PER_PAGE,
			page: 1
		};

		const cbThen = (page: ISearchPage) =>
		{
			if(!ignore)
			{
				setIssues(page.items);
				setStatus({ key: requestKey, error: null });
			}
		};

		const cbCatch = (err: unknown) =>
		{
			if(!ignore)
				setStatus({
					key: requestKey,
					error: err instanceof Error ? err.message : 'Unknown error'
				});
		};

		fetchIssues(data).then(cbThen).catch(cbCatch);

		return () => { ignore = true; };
	}, [filters, sortParams, requestKey]);

	const isSearchView = view === 'search';
	const visibleIssues = isSearchView ? issues : bookmarks;

	const showSkeletons = isSearchView && loading && !issues.length;

	const handleBookmark = (issue: IIssue) =>
	{
		toggleBookmark(issue);
	};

	return (
		<div className = "min-h-screen w-full flex flex-col items-center bg-[#202234] overflow-x-hidden">
			<main className = "max-w-7xl p-6 w-full">

				<div className = "flex justify-end">
					<button
						type = "button"
						aria-pressed = {!isSearchView}
						onClick = {() => setView(v => v === 'search' ? 'bookmarks' : 'search')}
						className = "mt-4 text-gray-500 hover:text-white hover:underline cursor-pointer select-none"
					>
						{isSearchView ? `show bookmarks (${bookmarks.length})` : 'show search'}
					</button>
				</div>

				{
					isSearchView && (
						<>
							<Search value = {search} setValue = {setSearch}/>
				
							<div className = "flex flex-wrap gap-1 mb-[15px]">	
								<SelectLanguages
									languages = {languages} 
									value = {selectedLanguages} 
									onChange = {setSelectedLanguages} 
									onToggleMode = {setLanguageMode}
								/>

								<SelectOrganization
									organizations = {organizations} 
									value = {selectedOrganizations}
									onChange = {setSelectedOrganizations}
								/>

								<SelectLabel
									labels = {LABELS} 
									value = {selectedLabels}
									onChange = {setSelectedLabels}
								/>

								<SelectBestMatch
									value = {selectedBestMatch}
									onChange = {setSelectedBestMatch}
								/>

								<SelectCreated
									value = {created}
									onChange = {setCreated}
								/>
							</div>
							
							{loading && <p className = "text-gray-500 mb-4">Loading...</p>}
							{error && <p className = "text-red-500 mb-4">{error}</p>}
						</>
					)
				}

				<div className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2 bg-[#202234]">
					{
						showSkeletons && Array.from({length: SKELETONCARD_COUNT}, (_, i) => <CardSkeleton key = {i} />)
					}
					{
						visibleIssues.map(issue => (
							<Card
								key = {issue.id}
								issue = {issue}
								isBookmarked = {bookmarkedIds.has(issue.id)}
								onToggleBookmark = {() => handleBookmark(issue)}
							/>
						))
					}
				</div>

				{!visibleIssues.length && !loading && !error && (
					<p className = "text-gray-500 mt-4">{isSearchView ? 'No issues found' : 'No bookmarks yet'}</p>
				)}
			</main>
		</div>
	);
}