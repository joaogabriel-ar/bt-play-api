import { Test, TestingModule } from '@nestjs/testing';
import { TournamentRegistrationsService } from './tournament-registrations.service';
import { TournamentRegistrationsRepository } from './tournament-registrations.repository';
import { CreateTournamentRegistrationDto } from './dto/create-tournament-registration.dto';
import { UpdateTournamentRegistrationDto } from './dto/update-tournament-registration.dto';

describe('TournamentRegistrationsService', () => {
	let service: TournamentRegistrationsService;
	let repository: jest.Mocked<TournamentRegistrationsRepository>;

	const mockRegistration = {
		id: 1,
		tournamentCategoryId: 1,
		playerId: 1,
		teamId: null,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TournamentRegistrationsService,
				{
					provide: TournamentRegistrationsRepository,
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

		service = module.get<TournamentRegistrationsService>(TournamentRegistrationsService);
		repository = module.get(TournamentRegistrationsRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should create a tournament registration', async () => {
			const dto: CreateTournamentRegistrationDto = {
				tournamentCategoryId: 1,
				playerId: 1,
			};
			repository.create.mockResolvedValue(mockRegistration);

			const result = await service.create(dto);

			expect(result).toEqual(mockRegistration);
			expect(repository.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return all tournament registrations', async () => {
			repository.findAll.mockResolvedValue([mockRegistration]);

			const result = await service.findAll();

			expect(result).toEqual([mockRegistration]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a tournament registration by id', async () => {
			repository.findOne.mockResolvedValue(mockRegistration);

			const result = await service.findOne(1);

			expect(result).toEqual(mockRegistration);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a tournament registration', async () => {
			const dto: UpdateTournamentRegistrationDto = { playerId: 2 };
			const updatedRegistration = { ...mockRegistration, playerId: 2 };
			repository.update.mockResolvedValue(updatedRegistration);

			const result = await service.update(1, dto);

			expect(result).toEqual(updatedRegistration);
			expect(repository.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a tournament registration', async () => {
			repository.remove.mockResolvedValue(mockRegistration);

			const result = await service.remove(1);

			expect(result).toEqual(mockRegistration);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
