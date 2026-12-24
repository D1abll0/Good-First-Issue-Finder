import { useState, useEffect, useRef } from 'react'

import { IconGithub, IconBookmark, IconStar, IconFork, IconCalendar, IconClock, IconTag, IconLink, IconCopy, IconMark, IconComment } from './icons'
import Label from './Label'
import { formatTime, formatCount } from '../lib/format'
import type { IIssue, IRepoInfo } from '../types/issue'

interface ICardProps
{
	issue: IIssue;
	repoInfo?: IRepoInfo;
	isBookmarked: boolean;
	onToggleBookmark: () => void;
};

const STYLE = {
	FOCUS: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
	card: "flex flex-col bg-[#27293e] border-[1px] border-solid border-[#494b58] hover:border-dashed hover:border-white p-5",
	iconBtn: "border border-[#494b58] p-[5px] text-[#494b58] hover:border-dashed hover:text-white hover:border-white",
	statsItem: "flex justify-center items-center gap-1 border-b border-gray-500",
	viewBtn: '',
};

STYLE.viewBtn = `flex items-center justify-center border border-[#494b58] p-[0_6px] text-[#494b58] hover:border-dashed hover:text-white hover:border-white ${STYLE.FOCUS}`;

export default function Card({ issue, repoInfo, isBookmarked, onToggleBookmark }: ICardProps)
{
	const [isCopied, setIsCopied] = useState(false);
	const timerRef = useRef<number | null>(null);

	useEffect(() =>
	{
		return () =>
		{
			if(timerRef.current !== null)
				window.clearTimeout(timerRef.current);
		};
	}, []);

	const handleCopy = async () =>
	{
		if(issue?.issueLink)
			await navigator.clipboard.writeText(issue.issueLink);
		else return;

		setIsCopied(true);

		if(timerRef.current !== null)
			window.clearTimeout(timerRef.current);

		timerRef.current = window.setTimeout(() => setIsCopied(false), 2000);
	};

	const [owner, repo] = issue.repoName.split('/');
	const created = formatTime(issue.createdAt);
	const commentsTitle = `${issue.commentCount} ${issue.commentCount === 1 ? 'comment' : 'comments'}`;

	return (
		<div className = {STYLE.card}>
			<div className = "flex items-center gap-1">
				<a
					href = {issue.repoLink}
					target = "_blank"
					className = {`min-w-0 flex items-start gap-1 hover:underline hover:text-white text-gray-500 font-mono ${STYLE.FOCUS}`}
				>
					<IconGithub style = "mt-[4px] shrink-0" />
					<div className="min-w-0 break-all">
						<span>{owner}</span>
						<span>/</span>
						<span>{repo}</span>
					</div>
				</a>
				<button
					type = "button"
					title = "Bookmark issue"
					aria-label = {`Bookmark issue: ${issue.issueTitle}`}
					aria-pressed = {isBookmarked}
					onClick = {onToggleBookmark}
					className = {`shrink-0 ml-auto mb-auto ${STYLE.iconBtn} p-[4px]! ${isBookmarked ? 'text-[#EFBF04] border-[#EFBF04]' : ''}`}
				>
					<IconBookmark />
				</button>
			</div>

			<div className = "flex mt-4 gap-1">
				<h2 className = "min-w-0 break-all">
					<span className = "text-gray-500 font-mono mr-1">#{issue.issueNumber}</span>
					<span className = "text-white text-lg">{issue.issueTitle}</span>
				</h2>

				<div className = "flex shrink-0 items-center justify-center gap-1 ml-auto mb-auto">
					<a
						href = {issue.issueLink}
						className = {STYLE.viewBtn}
						title = "Open on GitHub"
						target = "_blank"
						rel = "noreferrer"
					>
						<IconLink/>
						<span>View</span>
					</a>

					<button
						type = "button"
						title = "Copy GitHub Issue URL"
						aria-label = "Copy GitHub Issue URL"
						onClick = {handleCopy}
						className = {STYLE.iconBtn}
					>
						{isCopied ? <IconMark/> : <IconCopy/>}
					</button>
				</div>
			</div>

			<div className = "mt-auto">
				<div className = "flex flex-wrap items-center gap-1 mt-6 font-mono">
					<div className = "text-gray-500 flex justify-center items-center gap-1">
						{created.isRelative ? <IconClock/> : <IconCalendar/>}
						<time dateTime = {issue.createdAt}>{created.text}</time>
					</div>
					{ issue.labels.length !== 0 && <span className = "text-gray-500">·</span> }
					{
						issue.labels.map(label => <Label key = {label.name} name = {label.name} color = {label.color} />)
					}
				</div>

				<div className = "w-full h-[1px] bg-gray-500 my-3"></div>

				<div className = "flex flex-wrap gap-2 mt-6 text-sm text-gray-500">
					{
						repoInfo !== undefined && 
						<>
							<div className = {STYLE.statsItem} title = "Stars">
								<IconStar/>
								<span>{formatCount(repoInfo.stars)}</span>
							</div>
							<div className = {STYLE.statsItem} title = "Forks">
								<IconFork/>
								<span>{formatCount(repoInfo.forks)}</span>
							</div>
							<div className = {STYLE.statsItem} title = "Open issues in repository">
								<IconTag/>
								<span>{repoInfo.issueCount}</span>
							</div>
						</>
					}
					<div className = {STYLE.statsItem} title = {commentsTitle} >
						<IconComment/>
						<span>{issue.commentCount}</span>
					</div>
				</div>
			</div>
		</div>
	);
}