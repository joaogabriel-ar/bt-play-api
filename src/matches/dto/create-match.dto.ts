import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MatchStatus } from '../entities/match.entity';

export class CreateMatchDto {
	@ApiProperty({ example: 1 })
	tournamentCategoryId: number;

	@ApiPropertyOptional({ example: 1 })
	round?: number;

	@ApiPropertyOptional({ example: 1 })
	position?: number;

	@ApiPropertyOptional({ enum: MatchStatus, example: MatchStatus.SCHEDULED })
	status?: MatchStatus;

	@ApiPropertyOptional({ example: '2026-06-01T10:00:00Z' })
	scheduledAt?: Date;

	@ApiPropertyOptional({ example: null })
	nextMatchId?: number;
}
