import { Test, TestingModule } from '@nestjs/testing';
import { TournamentsController } from './tournaments.controller';
import { TournamentsService } from './tournaments.service';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { UpdateTournamentDto } from './dto/update-tournament.dto';

describe('TournamentsController', () => {
	let controller: TournamentsController;
	let service: jest.Mocked<TournamentsService>;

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
		const module: TestingModule = await Test.createTestingModule({
			controllers: [TournamentsController],
			providers: [
				{
					provide: TournamentsService,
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

		controller = module.get<TournamentsController>(TournamentsController);
		service = module.get(TournamentsService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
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
			service.create.mockResolvedValue(mockTournament);

			const result = await controller.create(dto);

			expect(result).toEqual(mockTournament);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of tournaments', async () => {
			service.findAll.mockResolvedValue([mockTournament]);

			const result = await controller.findAll();

			expect(result).toEqual([mockTournament]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a tournament by id', async () => {
			service.findOne.mockResolvedValue(mockTournament);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockTournament);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a tournament', async () => {
			const dto: UpdateTournamentDto = { name: 'Winter Open 2026' };
			const updatedTournament = { ...mockTournament, name: 'Winter Open 2026' };
			service.update.mockResolvedValue(updatedTournament);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedTournament);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a tournament', async () => {
			service.remove.mockResolvedValue(mockTournament);

			const result = await controller.remove('1');

			expect(result).toEqual(mockTournament);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
