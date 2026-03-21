import { Test, TestingModule } from '@nestjs/testing';
import { PlayersController } from './players.controller';
import { PlayersService } from './players.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

describe('PlayersController', () => {
	let controller: PlayersController;
	let service: jest.Mocked<PlayersService>;

	const mockPlayer = {
		id: 1,
		userId: 1,
		createdAt: new Date(),
		user: {
			id: 1,
			name: 'John Doe',
			email: 'john@example.com',
			password: 'hashedPassword',
			role: 'PLAYER' as const,
			createdAt: new Date(),
		},
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [PlayersController],
			providers: [
				{
					provide: PlayersService,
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

		controller = module.get<PlayersController>(PlayersController);
		service = module.get(PlayersService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create a player', async () => {
			const dto: CreatePlayerDto = { userId: 1 };
			service.create.mockResolvedValue(mockPlayer);

			const result = await controller.create(dto);

			expect(result).toEqual(mockPlayer);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of players', async () => {
			service.findAll.mockResolvedValue([mockPlayer]);

			const result = await controller.findAll();

			expect(result).toEqual([mockPlayer]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a player by id', async () => {
			service.findOne.mockResolvedValue(mockPlayer);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockPlayer);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a player', async () => {
			const dto: UpdatePlayerDto = { userId: 2 };
			const updatedPlayer = { ...mockPlayer, userId: 2 };
			service.update.mockResolvedValue(updatedPlayer);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedPlayer);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a player', async () => {
			service.remove.mockResolvedValue(mockPlayer);

			const result = await controller.remove('1');

			expect(result).toEqual(mockPlayer);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
