import type { ReactNode } from 'react'
import { useState, useRef, useCallback, useLayoutEffect } from 'react'

export type TScrollProgressStatus = 'progress' | 'show' | 'hide';

export interface IListProps
{
	children: ReactNode;
	className?: string;
	scrollProgressStatus?: TScrollProgressStatus;
};

export interface IScrollbarImitationProps
{
	y: number;
	height: number;
	color?: string;
	background?: string;
};

const MIN_THUMB_HEIGHT = 10;

function ScrollbarImitation({ y, height, color = '#00000000', background = '#00000000' }: IScrollbarImitationProps)
{
	return (
		<div className = "ml-[5px] w-[1px] relative" style = {{backgroundColor: background}}>
			<div
				className = "absolute top-0 left-0 w-full will-change-transform"
				style = {{
					height,
					backgroundColor: color,
					transform: `translate3d(0, ${y}px, 0)`,
				}}
			/>
		</div>
	);
}

export default function List({ children, className = '', scrollProgressStatus = 'hide' }: IListProps)
{
	const [thumbHeight, setThumbHeight] = useState<number>(0);
	const [thumbY, setThumbY] = useState<number>(0);

	const listRef = useRef<HTMLUListElement>(null);

	const updateScrollbar = useCallback(() =>
	{
		if(!listRef.current) return;

		const { scrollTop, scrollHeight, clientHeight } = listRef.current;
		const maxScrollTop = scrollHeight - clientHeight;

		if(scrollProgressStatus === 'hide' || maxScrollTop <= 0)
		{
			setThumbHeight(0);
			setThumbY(0);
			return;
		}

		if(scrollProgressStatus === 'show')
		{
			setThumbHeight(clientHeight);
			setThumbY(0);
			return;
		}

		if(scrollProgressStatus === 'progress')
		{
			const ratio = clientHeight / scrollHeight;
			const currentThumbHeight = Math.max(clientHeight * ratio, MIN_THUMB_HEIGHT);
			setThumbHeight(currentThumbHeight);

			const maxThumbTop = clientHeight - currentThumbHeight;
			setThumbY(scrollTop / maxScrollTop * maxThumbTop);
		}
	}, [scrollProgressStatus]);

	useLayoutEffect(() =>
	{
		updateScrollbar();
	});

	useLayoutEffect(() =>
	{
		if(!listRef.current) return;

		const observer = new ResizeObserver(() => updateScrollbar());
		observer.observe(listRef.current);
		
		return () => observer.disconnect();
	}, [updateScrollbar]);

	return (
		<div className = "flex min-h-0 min-w-0 flex-1">
			<ul
				ref = {listRef}
				role = "listbox"
				onScroll = {updateScrollbar}
				className = {`${className} grow min-w-0 scrollbar-none overflow-y-auto flex flex-col gap-[2px]`}
			>
				{children}
			</ul>
			{scrollProgressStatus !== 'hide' && <ScrollbarImitation y = {thumbY} height = {thumbHeight} color = "white" />}
		</div>
	);
}