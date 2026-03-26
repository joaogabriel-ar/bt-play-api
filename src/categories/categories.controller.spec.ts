import { Test, TestingModule } from '@nestjs/testing';
import { CategoriesController } from './categories.controller';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import {
	SkillLevel,
	Gender,
	AgeGroup,
	MatchType,
} from './entities/category.entity';

describe('CategoriesController', () => {
	let controller: CategoriesController;
	let service: jest.Mocked<CategoriesService>;

	const mockCategory = {
		id: 1,
		skillLevel: SkillLevel.A,
		gender: Gender.MALE,
		ageGroup: AgeGroup.OPEN,
		matchType: MatchType.SINGLES,
		name: null,
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [CategoriesController],
			providers: [
				{
					provide: CategoriesService,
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

		controller = module.get<CategoriesController>(CategoriesController);
		service = module.get(CategoriesService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create a category', async () => {
			const dto: CreateCategoryDto = {
				skillLevel: SkillLevel.A,
				gender: Gender.MALE,
				ageGroup: AgeGroup.OPEN,
				matchType: MatchType.SINGLES,
			};
			service.create.mockResolvedValue(mockCategory);

			const result = await controller.create(dto);

			expect(result).toEqual(mockCategory);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of categories', async () => {
			service.findAll.mockResolvedValue([mockCategory]);

			const result = await controller.findAll();

			expect(result).toEqual([mockCategory]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a category by id', async () => {
			service.findOne.mockResolvedValue(mockCategory);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockCategory);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a category', async () => {
			const dto: UpdateCategoryDto = { name: 'Updated Category' };
			const updatedCategory = { ...mockCategory, name: 'Updated Category' };
			service.update.mockResolvedValue(updatedCategory);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedCategory);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a category', async () => {
			service.remove.mockResolvedValue(mockCategory);

			const result = await controller.remove('1');

			expect(result).toEqual(mockCategory);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
