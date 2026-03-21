import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAddressDto {
	@ApiProperty({ example: 'Rua das Flores' })
	street: string;

	@ApiProperty({ example: '123' })
	number: string;

	@ApiPropertyOptional({ example: 'Bloco A, Apt 42' })
	complement?: string;

	@ApiProperty({ example: 'Centro' })
	neighborhood: string;

	@ApiProperty({ example: 'São Paulo' })
	city: string;

	@ApiProperty({ example: 'SP' })
	state: string;

	@ApiProperty({ example: '01001-000' })
	zipCode: string;
}
