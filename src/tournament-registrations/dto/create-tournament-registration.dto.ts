import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTournamentRegistrationDto {
	@ApiProperty({ example: 1 })
	tournamentCategoryId: number;

	@ApiPropertyOptional({ example: 1 })
	playerId?: number;

	@ApiPropertyOptional({ example: null })
	teamId?: number;
}
