import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMatchParticipantDto {
	@ApiProperty({ example: 1 })
	matchId: number;

	@ApiProperty({ example: 1 })
	position: number;

	@ApiPropertyOptional({ example: 1 })
	playerId?: number;

	@ApiPropertyOptional({ example: null })
	teamId?: number;

	@ApiPropertyOptional({ example: 0 })
	score?: number;

	@ApiPropertyOptional({ example: false })
	isWinner?: boolean;
}
