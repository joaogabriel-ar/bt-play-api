import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { UsersService } from './users.service';
import { UsersRepository } from './users.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRole } from '../../prisma/generated/client';

jest.mock('bcrypt');

describe('UsersService', () => {
	let service: UsersService;
	let repository: jest.Mocked<UsersRepository>;

	const mockUser = {
		id: 1,
		name: 'John Doe',
		email: 'john@example.com',
		password: 'hashedPassword',
		role: UserRole.PLAYER,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				UsersService,
				{
					provide: UsersRepository,
					useValue: {
						create: jest.fn(),
						findAll: jest.fn(),
						findOne: jest.fn(),
						update: jest.fn(),
						remove: jest.fn(),
					},
				},
			],
		}).compile();

		service = module.get<UsersService>(UsersService);
		repository = module.get(UsersRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should hash the password and create a user', async () => {
			const dto: CreateUserDto = {
				name: 'John Doe',
				email: 'john@example.com',
				password: 'StrongP@ss123',
				role: UserRole.PLAYER,
			};
			(bcrypt.hash as jest.Mock).mockResolvedValue('hashedPassword');
			repository.create.mockResolvedValue(mockUser);

			const result = await service.create(dto);

			expect(bcrypt.hash).toHaveBeenCalledWith('StrongP@ss123', 10);
			expect(repository.create).toHaveBeenCalledWith({
				...dto,
				password: 'hashedPassword',
			});
			expect(result).toEqual(mockUser);
		});
	});

	describe('findAll', () => {
		it('should return all users', async () => {
			repository.findAll.mockResolvedValue([mockUser]);

			const result = await service.findAll();

			expect(result).toEqual([mockUser]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a user by id', async () => {
			repository.findOne.mockResolvedValue(mockUser);

			const result = await service.findOne(1);

			expect(result).toEqual(mockUser);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should hash the password when provided and update the user', async () => {
			const dto: UpdateUserDto = { password: 'NewP@ss456' };
			const updatedUser = { ...mockUser, password: 'newHashedPassword' };
			(bcrypt.hash as jest.Mock).mockResolvedValue('newHashedPassword');
			repository.update.mockResolvedValue(updatedUser);

			const result = await service.update(1, dto);

			expect(bcrypt.hash).toHaveBeenCalledWith('NewP@ss456', 10);
			expect(repository.update).toHaveBeenCalledWith(1, {
				password: 'newHashedPassword',
			});
			expect(result).toEqual(updatedUser);
		});

		it('should not hash when password is not provided', async () => {
			const dto: UpdateUserDto = { name: 'Jane Doe' };
			const updatedUser = { ...mockUser, name: 'Jane Doe' };
			repository.update.mockResolvedValue(updatedUser);

			const result = await service.update(1, dto);

			expect(bcrypt.hash).not.toHaveBeenCalled();
			expect(repository.update).toHaveBeenCalledWith(1, dto);
			expect(result).toEqual(updatedUser);
		});
	});

	describe('remove', () => {
		it('should remove a user', async () => {
			repository.remove.mockResolvedValue(mockUser);

			const result = await service.remove(1);

			expect(result).toEqual(mockUser);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
