export const SkillLevel = {
	PROFESSIONAL: 'PROFESSIONAL',
	A: 'A',
	B: 'B',
	C: 'C',
	D: 'D',
} as const;
export type SkillLevel = (typeof SkillLevel)[keyof typeof SkillLevel];

export const Gender = {
	MALE: 'MALE',
	FEMALE: 'FEMALE',
	MIXED: 'MIXED',
} as const;
export type Gender = (typeof Gender)[keyof typeof Gender];

export const AgeGroup = {
	U12: 'U12',
	U14: 'U14',
	U18: 'U18',
	OPEN: 'OPEN',
	OVER_40: 'OVER_40',
	OVER_50: 'OVER_50',
	OVER_60: 'OVER_60',
} as const;
export type AgeGroup = (typeof AgeGroup)[keyof typeof AgeGroup];

export const MatchType = {
	SINGLES: 'SINGLES',
	DOUBLES: 'DOUBLES',
} as const;
export type MatchType = (typeof MatchType)[keyof typeof MatchType];

export class Category {}
