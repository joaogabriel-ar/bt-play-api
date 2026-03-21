import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CreateAddressDto } from './create-address.dto';

export class CreateArenaDto {
	@ApiProperty({ example: 'Arena BT Sports' })
	name: string;

	@ApiProperty({ example: 1 })
	ownerId: number;

	@ApiPropertyOptional({ example: '(11) 99999-8888' })
	phone?: string;

	@ApiPropertyOptional({ example: '12.345.678/0001-90' })
	cnpj?: string;

	@ApiPropertyOptional({ type: CreateAddressDto })
	address?: CreateAddressDto;
}
