import { Test, TestingModule } from '@nestjs/testing';
import { TournamentCategoriesService } from './tournament-categories.service';
import { TournamentCategoriesRepository } from './tournament-categories.repository';
import { CreateTournamentCategoryDto } from './dto/create-tournament-category.dto';
import { UpdateTournamentCategoryDto } from './dto/update-tournament-category.dto';

describe('TournamentCategoriesService', () => {
	let service: TournamentCategoriesService;
	let repository: jest.Mocked<TournamentCategoriesRepository>;

	const mockTournamentCategory = {
		id: 1,
		tournamentId: 1,
		categoryId: 1,
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TournamentCategoriesService,
				{
					provide: TournamentCategoriesRepository,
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

		service = module.get<TournamentCategoriesService>(TournamentCategoriesService);
		repository = module.get(TournamentCategoriesRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should create a tournament category', async () => {
			const dto: CreateTournamentCategoryDto = {
				tournamentId: 1,
				categoryId: 1,
			};
			repository.create.mockResolvedValue(mockTournamentCategory);

			const result = await service.create(dto);

			expect(result).toEqual(mockTournamentCategory);
			expect(repository.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return all tournament categories', async () => {
			repository.findAll.mockResolvedValue([mockTournamentCategory]);

			const result = await service.findAll();

			expect(result).toEqual([mockTournamentCategory]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a tournament category by id', async () => {
			repository.findOne.mockResolvedValue(mockTournamentCategory);

			const result = await service.findOne(1);

			expect(result).toEqual(mockTournamentCategory);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a tournament category', async () => {
			const dto: UpdateTournamentCategoryDto = { categoryId: 2 };
			const updatedTournamentCategory = { ...mockTournamentCategory, categoryId: 2 };
			repository.update.mockResolvedValue(updatedTournamentCategory);

			const result = await service.update(1, dto);

			expect(result).toEqual(updatedTournamentCategory);
			expect(repository.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a tournament category', async () => {
			repository.remove.mockResolvedValue(mockTournamentCategory);

			const result = await service.remove(1);

			expect(result).toEqual(mockTournamentCategory);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
