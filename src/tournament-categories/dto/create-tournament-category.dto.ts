import { ApiProperty } from '@nestjs/swagger';

export class CreateTournamentCategoryDto {
	@ApiProperty({ example: 1 })
	tournamentId: number;

	@ApiProperty({ example: 1 })
	categoryId: number;
}
