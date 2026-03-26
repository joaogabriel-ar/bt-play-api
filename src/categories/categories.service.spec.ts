import { Test, TestingModule } from '@nestjs/testing';
import { CategoriesService } from './categories.service';
import { CategoriesRepository } from './categories.repository';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import {
	SkillLevel,
	Gender,
	AgeGroup,
	MatchType,
} from './entities/category.entity';

describe('CategoriesService', () => {
	let service: CategoriesService;
	let repository: jest.Mocked<CategoriesRepository>;

	const mockCategory = {
		id: 1,
		skillLevel: SkillLevel.A,
		gender: Gender.MALE,
		ageGroup: AgeGroup.OPEN,
		matchType: MatchType.SINGLES,
		name: null,
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				CategoriesService,
				{
					provide: CategoriesRepository,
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

		service = module.get<CategoriesService>(CategoriesService);
		repository = module.get(CategoriesRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should create a category', async () => {
			const dto: CreateCategoryDto = {
				skillLevel: SkillLevel.A,
				gender: Gender.MALE,
				ageGroup: AgeGroup.OPEN,
				matchType: MatchType.SINGLES,
			};
			repository.create.mockResolvedValue(mockCategory);

			const result = await service.create(dto);

			expect(result).toEqual(mockCategory);
			expect(repository.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return all categories', async () => {
			repository.findAll.mockResolvedValue([mockCategory]);

			const result = await service.findAll();

			expect(result).toEqual([mockCategory]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a category by id', async () => {
			repository.findOne.mockResolvedValue(mockCategory);

			const result = await service.findOne(1);

			expect(result).toEqual(mockCategory);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a category', async () => {
			const dto: UpdateCategoryDto = { name: 'Updated Category' };
			const updatedCategory = { ...mockCategory, name: 'Updated Category' };
			repository.update.mockResolvedValue(updatedCategory);

			const result = await service.update(1, dto);

			expect(result).toEqual(updatedCategory);
			expect(repository.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a category', async () => {
			repository.remove.mockResolvedValue(mockCategory);

			const result = await service.remove(1);

			expect(result).toEqual(mockCategory);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
