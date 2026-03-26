import { Test, TestingModule } from '@nestjs/testing';
import { MatchesRepository } from './matches.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { MatchStatus } from './entities/match.entity';

describe('MatchesRepository', () => {
	let repository: MatchesRepository;
	let prisma: {
		match: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockMatch = {
		id: 1,
		tournamentCategoryId: 1,
		round: 1,
		position: 1,
		status: MatchStatus.SCHEDULED,
		scheduledAt: new Date('2026-06-01T10:00:00Z'),
		nextMatchId: null,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		prisma = {
			match: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				MatchesRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<MatchesRepository>(MatchesRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a match', async () => {
			const dto: CreateMatchDto = {
				tournamentCategoryId: 1,
				round: 1,
				position: 1,
				status: MatchStatus.SCHEDULED,
				scheduledAt: new Date('2026-06-01T10:00:00Z'),
			};
			prisma.match.create.mockResolvedValue(mockMatch);

			const result = await repository.create(dto);

			expect(result).toEqual(mockMatch);
			expect(prisma.match.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all matches', async () => {
			prisma.match.findMany.mockResolvedValue([mockMatch]);

			const result = await repository.findAll();

			expect(result).toEqual([mockMatch]);
			expect(prisma.match.findMany).toHaveBeenCalledWith({
				include: { participants: true, tournamentCategory: true },
			});
		});
	});

	describe('findOne', () => {
		it('should return a match by id', async () => {
			prisma.match.findUnique.mockResolvedValue(mockMatch);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockMatch);
			expect(prisma.match.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { participants: true, tournamentCategory: true },
			});
		});
	});

	describe('update', () => {
		it('should update a match', async () => {
			const dto: UpdateMatchDto = { round: 2 };
			const updatedMatch = { ...mockMatch, round: 2 };
			prisma.match.update.mockResolvedValue(updatedMatch);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedMatch);
			expect(prisma.match.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a match', async () => {
			prisma.match.delete.mockResolvedValue(mockMatch);

			const result = await repository.remove(1);

			expect(result).toEqual(mockMatch);
			expect(prisma.match.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
