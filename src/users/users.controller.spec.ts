import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserRole } from '../../prisma/generated/client';

describe('UsersController', () => {
	let controller: UsersController;
	let service: jest.Mocked<UsersService>;

	const mockUser = {
		id: 1,
		name: 'John Doe',
		email: 'john@example.com',
		password: 'hashedPassword',
		role: UserRole.PLAYER,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [UsersController],
			providers: [
				{
					provide: UsersService,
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

		controller = module.get<UsersController>(UsersController);
		service = module.get(UsersService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create a user', async () => {
			const dto: CreateUserDto = {
				name: 'John Doe',
				email: 'john@example.com',
				password: 'StrongP@ss123',
				role: UserRole.PLAYER,
			};
			service.create.mockResolvedValue(mockUser);

			const result = await controller.create(dto);

			expect(result).toEqual(mockUser);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of users', async () => {
			service.findAll.mockResolvedValue([mockUser]);

			const result = await controller.findAll();

			expect(result).toEqual([mockUser]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a user by id', async () => {
			service.findOne.mockResolvedValue(mockUser);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockUser);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a user', async () => {
			const dto: UpdateUserDto = { name: 'Jane Doe' };
			const updatedUser = { ...mockUser, name: 'Jane Doe' };
			service.update.mockResolvedValue(updatedUser);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedUser);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a user', async () => {
			service.remove.mockResolvedValue(mockUser);

			const result = await controller.remove('1');

			expect(result).toEqual(mockUser);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
