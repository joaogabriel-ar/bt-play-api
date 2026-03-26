import { Test, TestingModule } from '@nestjs/testing';
import { TournamentCategoriesController } from './tournament-categories.controller';
import { TournamentCategoriesService } from './tournament-categories.service';
import { CreateTournamentCategoryDto } from './dto/create-tournament-category.dto';
import { UpdateTournamentCategoryDto } from './dto/update-tournament-category.dto';

describe('TournamentCategoriesController', () => {
	let controller: TournamentCategoriesController;
	let service: jest.Mocked<TournamentCategoriesService>;

	const mockTournamentCategory = {
		id: 1,
		tournamentId: 1,
		categoryId: 1,
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [TournamentCategoriesController],
			providers: [
				{
					provide: TournamentCategoriesService,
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

		controller = module.get<TournamentCategoriesController>(TournamentCategoriesController);
		service = module.get(TournamentCategoriesService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create a tournament category', async () => {
			const dto: CreateTournamentCategoryDto = {
				tournamentId: 1,
				categoryId: 1,
			};
			service.create.mockResolvedValue(mockTournamentCategory);

			const result = await controller.create(dto);

			expect(result).toEqual(mockTournamentCategory);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of tournament categories', async () => {
			service.findAll.mockResolvedValue([mockTournamentCategory]);

			const result = await controller.findAll();

			expect(result).toEqual([mockTournamentCategory]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a tournament category by id', async () => {
			service.findOne.mockResolvedValue(mockTournamentCategory);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockTournamentCategory);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a tournament category', async () => {
			const dto: UpdateTournamentCategoryDto = { categoryId: 2 };
			const updatedTournamentCategory = { ...mockTournamentCategory, categoryId: 2 };
			service.update.mockResolvedValue(updatedTournamentCategory);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedTournamentCategory);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a tournament category', async () => {
			service.remove.mockResolvedValue(mockTournamentCategory);

			const result = await controller.remove('1');

			expect(result).toEqual(mockTournamentCategory);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
