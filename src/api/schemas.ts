import { z } from 'zod';

const labelSchema = z.object(
{
	name: z.string(),
	color: z.string().optional(),
});

export const issueSchema = z.object(
{
	id: z.number(),
	title: z.string(),
	html_url: z.string(),
	number: z.number(),
	repository_url: z.string(),
	labels: z.array(labelSchema),
	comments: z.number(),
	created_at: z.string(),
});

export const searchIssueResponseSchema = z.object(
{
	total_count: z.number(),
	incomplete_results: z.boolean(),
	items: z.array(issueSchema),
});

export const organizationSchema = z.object(
{
	login: z.string(),
});

export const searchOrganizationResponseSchema = z.object(
{
	total_count: z.number(),
	incomplete_results: z.boolean(),
	items: z.array(organizationSchema),
});

export type TIssueDto = z.infer<typeof issueSchema>;
export type TOrganizationDto = z.infer<typeof organizationSchema>;