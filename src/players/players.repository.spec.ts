import { Test, TestingModule } from '@nestjs/testing';
import { PlayersRepository } from './players.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

describe('PlayersRepository', () => {
	let repository: PlayersRepository;
	let prisma: {
		player: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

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
		prisma = {
			player: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				PlayersRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<PlayersRepository>(PlayersRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a player', async () => {
			const dto: CreatePlayerDto = { userId: 1 };
			prisma.player.create.mockResolvedValue(mockPlayer);

			const result = await repository.create(dto);

			expect(result).toEqual(mockPlayer);
			expect(prisma.player.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all players with user included', async () => {
			prisma.player.findMany.mockResolvedValue([mockPlayer]);

			const result = await repository.findAll();

			expect(result).toEqual([mockPlayer]);
			expect(prisma.player.findMany).toHaveBeenCalledWith({
				include: { user: true },
			});
		});
	});

	describe('findOne', () => {
		it('should return a player by id with user included', async () => {
			prisma.player.findUnique.mockResolvedValue(mockPlayer);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockPlayer);
			expect(prisma.player.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { user: true },
			});
		});
	});

	describe('update', () => {
		it('should update a player', async () => {
			const dto: UpdatePlayerDto = { userId: 2 };
			const updatedPlayer = { ...mockPlayer, userId: 2 };
			prisma.player.update.mockResolvedValue(updatedPlayer);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedPlayer);
			expect(prisma.player.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a player', async () => {
			prisma.player.delete.mockResolvedValue(mockPlayer);

			const result = await repository.remove(1);

			expect(result).toEqual(mockPlayer);
			expect(prisma.player.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
