import { ApiProperty } from '@nestjs/swagger';

export class CreatePlayerDto {
	@ApiProperty({ example: 1 })
	userId: number;
}
