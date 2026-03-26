import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTournamentDto {
	@ApiProperty({ example: 'Summer Open 2026' })
	name: string;

	@ApiPropertyOptional({ example: 'Annual beach tennis tournament' })
	description?: string;

	@ApiProperty({ example: '2026-06-01T10:00:00Z' })
	startDate: Date;

	@ApiPropertyOptional({ example: '2026-06-03T18:00:00Z' })
	endDate?: Date;

	@ApiProperty({ example: 1 })
	arenaId: number;
}
