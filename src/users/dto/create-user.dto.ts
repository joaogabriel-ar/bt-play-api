import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../../../prisma/generated/client';

export class CreateUserDto {
	@ApiProperty({ example: 'John Doe' })
	name: string;

	@ApiProperty({ example: 'john@example.com' })
	email: string;

	@ApiProperty({ example: 'StrongP@ss123' })
	password: string;

	@ApiProperty({ enum: UserRole, example: UserRole.PLAYER })
	role: UserRole;
}
