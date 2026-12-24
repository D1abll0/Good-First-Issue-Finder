import type { ReactNode } from 'react'
import useSelect from './context'

interface IContentProps
{
	children: ReactNode;
	className?: string;
};

export default function Content({ children, className = '' }: IContentProps )
{
	const { open } = useSelect();

	if(!open) return null;
	
	return (
		<div className = {`${className} absolute z-10 w-full bg-[#191b2a] mt-[3px] p-[5px] border border-white border-dashed`}>
			{children}
		</div>
	);
}