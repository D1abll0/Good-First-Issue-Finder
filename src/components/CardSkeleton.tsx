const STYLE_BLOCK = "bg-[#494b58]/40 rounded-none";

export default function CardSkeleton()
{
	return (
		<div
			role = "status"
			aria-label = "Loading issue"
			className = "flex flex-col min-w-0 bg-[#27293e] border-solid border-[#494b58] p-5 anumate-pulse"
		>
			<div className = "flex items-center gap-1">
				<div className = {`${STYLE_BLOCK} h-[16px] w-[55%]`}></div>
				<div className = {`${STYLE_BLOCK} ml-auto h-[26px] w-[26px] shrink-0`}></div>
			</div>

			<div className = "mt-4 space-y-2">
				<div className = {`${STYLE_BLOCK} h-[18px] w-[90%]`}></div>
				<div className = {`${STYLE_BLOCK} h-[18px] w-[65%]`}></div>
			</div>

			<div className = "mt-auto">
				<div className = "flex flex-wrap items-center gap-2 mt-6">
					<div className = {`${STYLE_BLOCK} h-[18px] w-[90px]`}></div>
					<div className = {`${STYLE_BLOCK} h-[18px] w-[65px]`}></div>
				</div>

				<div className = "w-full h-[1px] bg-gray-500 my-3"></div>

				<div className = "flex gap-2 mt-6">
					<div className = {`${STYLE_BLOCK} h-[14px] w-[40px]`}></div>
				</div>
			</div>
		</div>
	);
}