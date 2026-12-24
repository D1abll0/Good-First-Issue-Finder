export type TMode = 'include' | 'exclude';

export interface IOption<T = string>
{
	value: T;
	label: string;
};

export interface IOptionItemProps<T = string>
{
	option: IOption<T>;
	checked: boolean;
	multi: boolean;
	onToggle: (value: T) => void;
};

export interface IModeSwitchProps
{
	mode: TMode;
	onChange: (mode: TMode) => void;
};

export interface IScrollbarImitationProps
{
	y: number;
	height: number;
	color?: string;
	background?: string;
};

export interface IDropdownListProps<T = string>
{
	label: string;
	options: IOption[];
	selected: T[];
	onChange: (value: T[]) => void;
	multi?: boolean;
	mode?: TMode;
	onModeChange?: (mode: TMode) => void;
	placeholder?: string;
};