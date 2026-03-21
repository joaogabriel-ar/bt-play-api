import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
	private readonly SALT_ROUNDS = 10;

	constructor(private readonly usersRepository: UsersRepository) {}

	async create(createUserDto: CreateUserDto) {
		const hashedPassword = await bcrypt.hash(
			createUserDto.password,
			this.SALT_ROUNDS,
		);
		return this.usersRepository.create({
			...createUserDto,
			password: hashedPassword,
		});
	}

	findAll() {
		return this.usersRepository.findAll();
	}

	findOne(id: number) {
		return this.usersRepository.findOne(id);
	}

	async update(id: number, updateUserDto: UpdateUserDto) {
		if (updateUserDto.password) {
			updateUserDto.password = await bcrypt.hash(
				updateUserDto.password,
				this.SALT_ROUNDS,
			);
		}
		return this.usersRepository.update(id, updateUserDto);
	}

	remove(id: number) {
		return this.usersRepository.remove(id);
	}
}
