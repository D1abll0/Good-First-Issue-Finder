export interface ILabel
{
	name: string;
	color: string;
};

export interface IRepoInfo
{
	stars: number;
	forks: number;
	issueCount: number;
};

export interface IIssue
{
	id: number;
	repoName: string;
	repoLink: string;
	issueTitle: string;
	issueLink: string;
	issueNumber: number;
	labels: ILabel[];
	createdAt: string;
	commentCount: number;
};