import { Test, TestingModule } from '@nestjs/testing';
import { CategoriesRepository } from './categories.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import {
	SkillLevel,
	Gender,
	AgeGroup,
	MatchType,
} from './entities/category.entity';

describe('CategoriesRepository', () => {
	let repository: CategoriesRepository;
	let prisma: {
		category: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockCategory = {
		id: 1,
		skillLevel: SkillLevel.A,
		gender: Gender.MALE,
		ageGroup: AgeGroup.OPEN,
		matchType: MatchType.SINGLES,
		name: null,
	};

	beforeEach(async () => {
		prisma = {
			category: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				CategoriesRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<CategoriesRepository>(CategoriesRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a category', async () => {
			const dto: CreateCategoryDto = {
				skillLevel: SkillLevel.A,
				gender: Gender.MALE,
				ageGroup: AgeGroup.OPEN,
				matchType: MatchType.SINGLES,
			};
			prisma.category.create.mockResolvedValue(mockCategory);

			const result = await repository.create(dto);

			expect(result).toEqual(mockCategory);
			expect(prisma.category.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all categories', async () => {
			prisma.category.findMany.mockResolvedValue([mockCategory]);

			const result = await repository.findAll();

			expect(result).toEqual([mockCategory]);
			expect(prisma.category.findMany).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a category by id', async () => {
			prisma.category.findUnique.mockResolvedValue(mockCategory);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockCategory);
			expect(prisma.category.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});

	describe('update', () => {
		it('should update a category', async () => {
			const dto: UpdateCategoryDto = { name: 'Updated Category' };
			const updatedCategory = { ...mockCategory, name: 'Updated Category' };
			prisma.category.update.mockResolvedValue(updatedCategory);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedCategory);
			expect(prisma.category.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a category', async () => {
			prisma.category.delete.mockResolvedValue(mockCategory);

			const result = await repository.remove(1);

			expect(result).toEqual(mockCategory);
			expect(prisma.category.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
