import { Test, TestingModule } from '@nestjs/testing';
import { TournamentsRepository } from './tournaments.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { UpdateTournamentDto } from './dto/update-tournament.dto';

describe('TournamentsRepository', () => {
	let repository: TournamentsRepository;
	let prisma: {
		tournament: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockTournament = {
		id: 1,
		name: 'Summer Open 2026',
		description: 'Annual beach tennis tournament',
		startDate: new Date('2026-06-01T10:00:00Z'),
		endDate: new Date('2026-06-03T18:00:00Z'),
		arenaId: 1,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		prisma = {
			tournament: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TournamentsRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<TournamentsRepository>(TournamentsRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a tournament', async () => {
			const dto: CreateTournamentDto = {
				name: 'Summer Open 2026',
				description: 'Annual beach tennis tournament',
				startDate: new Date('2026-06-01T10:00:00Z'),
				endDate: new Date('2026-06-03T18:00:00Z'),
				arenaId: 1,
			};
			prisma.tournament.create.mockResolvedValue(mockTournament);

			const result = await repository.create(dto);

			expect(result).toEqual(mockTournament);
			expect(prisma.tournament.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all tournaments', async () => {
			prisma.tournament.findMany.mockResolvedValue([mockTournament]);

			const result = await repository.findAll();

			expect(result).toEqual([mockTournament]);
			expect(prisma.tournament.findMany).toHaveBeenCalledWith({
				include: { arena: true, categories: true },
			});
		});
	});

	describe('findOne', () => {
		it('should return a tournament by id', async () => {
			prisma.tournament.findUnique.mockResolvedValue(mockTournament);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockTournament);
			expect(prisma.tournament.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { arena: true, categories: true },
			});
		});
	});

	describe('update', () => {
		it('should update a tournament', async () => {
			const dto: UpdateTournamentDto = { name: 'Winter Open 2026' };
			const updatedTournament = { ...mockTournament, name: 'Winter Open 2026' };
			prisma.tournament.update.mockResolvedValue(updatedTournament);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedTournament);
			expect(prisma.tournament.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a tournament', async () => {
			prisma.tournament.delete.mockResolvedValue(mockTournament);

			const result = await repository.remove(1);

			expect(result).toEqual(mockTournament);
			expect(prisma.tournament.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
