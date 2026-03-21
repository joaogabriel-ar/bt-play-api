import { Test, TestingModule } from '@nestjs/testing';
import { PlayersService } from './players.service';
import { PlayersRepository } from './players.repository';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

describe('PlayersService', () => {
	let service: PlayersService;
	let repository: jest.Mocked<PlayersRepository>;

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
			providers: [
				PlayersService,
				{
					provide: PlayersRepository,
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

		service = module.get<PlayersService>(PlayersService);
		repository = module.get(PlayersRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should create a player', async () => {
			const dto: CreatePlayerDto = { userId: 1 };
			repository.create.mockResolvedValue(mockPlayer);

			const result = await service.create(dto);

			expect(result).toEqual(mockPlayer);
			expect(repository.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return all players', async () => {
			repository.findAll.mockResolvedValue([mockPlayer]);

			const result = await service.findAll();

			expect(result).toEqual([mockPlayer]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a player by id', async () => {
			repository.findOne.mockResolvedValue(mockPlayer);

			const result = await service.findOne(1);

			expect(result).toEqual(mockPlayer);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a player', async () => {
			const dto: UpdatePlayerDto = { userId: 2 };
			const updatedPlayer = { ...mockPlayer, userId: 2 };
			repository.update.mockResolvedValue(updatedPlayer);

			const result = await service.update(1, dto);

			expect(result).toEqual(updatedPlayer);
			expect(repository.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a player', async () => {
			repository.remove.mockResolvedValue(mockPlayer);

			const result = await service.remove(1);

			expect(result).toEqual(mockPlayer);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
