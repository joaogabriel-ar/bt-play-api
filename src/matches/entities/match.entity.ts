export const MatchStatus = {
	SCHEDULED: 'SCHEDULED',
	IN_PROGRESS: 'IN_PROGRESS',
	FINISHED: 'FINISHED',
	CANCELLED: 'CANCELLED',
} as const;

export type MatchStatus = (typeof MatchStatus)[keyof typeof MatchStatus];

export class Match {}
