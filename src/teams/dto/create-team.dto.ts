import { ApiProperty } from '@nestjs/swagger';

export class CreateTeamDto {
	@ApiProperty({ example: 1 })
	player1Id: number;

	@ApiProperty({ example: 2 })
	player2Id: number;
}
