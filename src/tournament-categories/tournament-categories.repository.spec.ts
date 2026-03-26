import { Test, TestingModule } from '@nestjs/testing';
import { TournamentCategoriesRepository } from './tournament-categories.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTournamentCategoryDto } from './dto/create-tournament-category.dto';
import { UpdateTournamentCategoryDto } from './dto/update-tournament-category.dto';

describe('TournamentCategoriesRepository', () => {
	let repository: TournamentCategoriesRepository;
	let prisma: {
		tournamentCategory: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockTournamentCategory = {
		id: 1,
		tournamentId: 1,
		categoryId: 1,
	};

	beforeEach(async () => {
		prisma = {
			tournamentCategory: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TournamentCategoriesRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<TournamentCategoriesRepository>(TournamentCategoriesRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a tournament category', async () => {
			const dto: CreateTournamentCategoryDto = {
				tournamentId: 1,
				categoryId: 1,
			};
			prisma.tournamentCategory.create.mockResolvedValue(mockTournamentCategory);

			const result = await repository.create(dto);

			expect(result).toEqual(mockTournamentCategory);
			expect(prisma.tournamentCategory.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all tournament categories', async () => {
			prisma.tournamentCategory.findMany.mockResolvedValue([mockTournamentCategory]);

			const result = await repository.findAll();

			expect(result).toEqual([mockTournamentCategory]);
			expect(prisma.tournamentCategory.findMany).toHaveBeenCalledWith({ include: { tournament: true, category: true } });
		});
	});

	describe('findOne', () => {
		it('should return a tournament category by id', async () => {
			prisma.tournamentCategory.findUnique.mockResolvedValue(mockTournamentCategory);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockTournamentCategory);
			expect(prisma.tournamentCategory.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { tournament: true, category: true },
			});
		});
	});

	describe('update', () => {
		it('should update a tournament category', async () => {
			const dto: UpdateTournamentCategoryDto = { categoryId: 2 };
			const updatedTournamentCategory = { ...mockTournamentCategory, categoryId: 2 };
			prisma.tournamentCategory.update.mockResolvedValue(updatedTournamentCategory);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedTournamentCategory);
			expect(prisma.tournamentCategory.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a tournament category', async () => {
			prisma.tournamentCategory.delete.mockResolvedValue(mockTournamentCategory);

			const result = await repository.remove(1);

			expect(result).toEqual(mockTournamentCategory);
			expect(prisma.tournamentCategory.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
