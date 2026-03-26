import { Test, TestingModule } from '@nestjs/testing';
import { TournamentRegistrationsController } from './tournament-registrations.controller';
import { TournamentRegistrationsService } from './tournament-registrations.service';
import { CreateTournamentRegistrationDto } from './dto/create-tournament-registration.dto';
import { UpdateTournamentRegistrationDto } from './dto/update-tournament-registration.dto';

describe('TournamentRegistrationsController', () => {
	let controller: TournamentRegistrationsController;
	let service: jest.Mocked<TournamentRegistrationsService>;

	const mockRegistration = {
		id: 1,
		tournamentCategoryId: 1,
		playerId: 1,
		teamId: null,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [TournamentRegistrationsController],
			providers: [
				{
					provide: TournamentRegistrationsService,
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

		controller = module.get<TournamentRegistrationsController>(TournamentRegistrationsController);
		service = module.get(TournamentRegistrationsService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create a tournament registration', async () => {
			const dto: CreateTournamentRegistrationDto = {
				tournamentCategoryId: 1,
				playerId: 1,
			};
			service.create.mockResolvedValue(mockRegistration);

			const result = await controller.create(dto);

			expect(result).toEqual(mockRegistration);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of tournament registrations', async () => {
			service.findAll.mockResolvedValue([mockRegistration]);

			const result = await controller.findAll();

			expect(result).toEqual([mockRegistration]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a tournament registration by id', async () => {
			service.findOne.mockResolvedValue(mockRegistration);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockRegistration);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a tournament registration', async () => {
			const dto: UpdateTournamentRegistrationDto = { playerId: 2 };
			const updatedRegistration = { ...mockRegistration, playerId: 2 };
			service.update.mockResolvedValue(updatedRegistration);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedRegistration);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a tournament registration', async () => {
			service.remove.mockResolvedValue(mockRegistration);

			const result = await controller.remove('1');

			expect(result).toEqual(mockRegistration);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
