import { Test, TestingModule } from '@nestjs/testing';
import { MatchesService } from './matches.service';
import { MatchesRepository } from './matches.repository';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { MatchStatus } from './entities/match.entity';

describe('MatchesService', () => {
	let service: MatchesService;
	let repository: jest.Mocked<MatchesRepository>;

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
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				MatchesService,
				{
					provide: MatchesRepository,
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

		service = module.get<MatchesService>(MatchesService);
		repository = module.get(MatchesRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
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
			repository.create.mockResolvedValue(mockMatch);

			const result = await service.create(dto);

			expect(repository.create).toHaveBeenCalledWith(dto);
			expect(result).toEqual(mockMatch);
		});
	});

	describe('findAll', () => {
		it('should return all matches', async () => {
			repository.findAll.mockResolvedValue([mockMatch]);

			const result = await service.findAll();

			expect(result).toEqual([mockMatch]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a match by id', async () => {
			repository.findOne.mockResolvedValue(mockMatch);

			const result = await service.findOne(1);

			expect(result).toEqual(mockMatch);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a match', async () => {
			const dto: UpdateMatchDto = { round: 2 };
			const updatedMatch = { ...mockMatch, round: 2 };
			repository.update.mockResolvedValue(updatedMatch);

			const result = await service.update(1, dto);

			expect(repository.update).toHaveBeenCalledWith(1, dto);
			expect(result).toEqual(updatedMatch);
		});
	});

	describe('remove', () => {
		it('should remove a match', async () => {
			repository.remove.mockResolvedValue(mockMatch);

			const result = await service.remove(1);

			expect(result).toEqual(mockMatch);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
