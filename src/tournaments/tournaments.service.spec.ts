import { Test, TestingModule } from '@nestjs/testing';
import { TournamentsService } from './tournaments.service';
import { TournamentsRepository } from './tournaments.repository';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { UpdateTournamentDto } from './dto/update-tournament.dto';

describe('TournamentsService', () => {
	let service: TournamentsService;
	let repository: jest.Mocked<TournamentsRepository>;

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
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TournamentsService,
				{
					provide: TournamentsRepository,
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

		service = module.get<TournamentsService>(TournamentsService);
		repository = module.get(TournamentsRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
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
			repository.create.mockResolvedValue(mockTournament);

			const result = await service.create(dto);

			expect(result).toEqual(mockTournament);
			expect(repository.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return all tournaments', async () => {
			repository.findAll.mockResolvedValue([mockTournament]);

			const result = await service.findAll();

			expect(result).toEqual([mockTournament]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a tournament by id', async () => {
			repository.findOne.mockResolvedValue(mockTournament);

			const result = await service.findOne(1);

			expect(result).toEqual(mockTournament);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a tournament', async () => {
			const dto: UpdateTournamentDto = { name: 'Winter Open 2026' };
			const updatedTournament = { ...mockTournament, name: 'Winter Open 2026' };
			repository.update.mockResolvedValue(updatedTournament);

			const result = await service.update(1, dto);

			expect(result).toEqual(updatedTournament);
			expect(repository.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a tournament', async () => {
			repository.remove.mockResolvedValue(mockTournament);

			const result = await service.remove(1);

			expect(result).toEqual(mockTournament);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
