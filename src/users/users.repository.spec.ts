import { Test, TestingModule } from '@nestjs/testing';
import { UsersRepository } from './users.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRole } from '../../prisma/generated/client';

describe('UsersRepository', () => {
	let repository: UsersRepository;
	let prisma: {
		user: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockUser = {
		id: 1,
		name: 'John Doe',
		email: 'john@example.com',
		password: 'hashedPassword',
		role: UserRole.PLAYER,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		prisma = {
			user: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				UsersRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<UsersRepository>(UsersRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a user', async () => {
			const dto: CreateUserDto = {
				name: 'John Doe',
				email: 'john@example.com',
				password: 'hashedPassword',
				role: UserRole.PLAYER,
			};
			prisma.user.create.mockResolvedValue(mockUser);

			const result = await repository.create(dto);

			expect(result).toEqual(mockUser);
			expect(prisma.user.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all users', async () => {
			prisma.user.findMany.mockResolvedValue([mockUser]);

			const result = await repository.findAll();

			expect(result).toEqual([mockUser]);
			expect(prisma.user.findMany).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a user by id', async () => {
			prisma.user.findUnique.mockResolvedValue(mockUser);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockUser);
			expect(prisma.user.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});

	describe('update', () => {
		it('should update a user', async () => {
			const dto: UpdateUserDto = { name: 'Jane Doe' };
			const updatedUser = { ...mockUser, name: 'Jane Doe' };
			prisma.user.update.mockResolvedValue(updatedUser);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedUser);
			expect(prisma.user.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a user', async () => {
			prisma.user.delete.mockResolvedValue(mockUser);

			const result = await repository.remove(1);

			expect(result).toEqual(mockUser);
			expect(prisma.user.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
