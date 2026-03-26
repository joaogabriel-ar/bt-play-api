import { Test, TestingModule } from '@nestjs/testing';
import { TournamentRegistrationsRepository } from './tournament-registrations.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTournamentRegistrationDto } from './dto/create-tournament-registration.dto';
import { UpdateTournamentRegistrationDto } from './dto/update-tournament-registration.dto';

describe('TournamentRegistrationsRepository', () => {
	let repository: TournamentRegistrationsRepository;
	let prisma: {
		tournamentRegistration: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockRegistration = {
		id: 1,
		tournamentCategoryId: 1,
		playerId: 1,
		teamId: null,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		prisma = {
			tournamentRegistration: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TournamentRegistrationsRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<TournamentRegistrationsRepository>(TournamentRegistrationsRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a tournament registration', async () => {
			const dto: CreateTournamentRegistrationDto = {
				tournamentCategoryId: 1,
				playerId: 1,
			};
			prisma.tournamentRegistration.create.mockResolvedValue(mockRegistration);

			const result = await repository.create(dto);

			expect(result).toEqual(mockRegistration);
			expect(prisma.tournamentRegistration.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all tournament registrations', async () => {
			prisma.tournamentRegistration.findMany.mockResolvedValue([mockRegistration]);

			const result = await repository.findAll();

			expect(result).toEqual([mockRegistration]);
			expect(prisma.tournamentRegistration.findMany).toHaveBeenCalledWith({
				include: { tournamentCategory: true, player: true, team: true },
			});
		});
	});

	describe('findOne', () => {
		it('should return a tournament registration by id', async () => {
			prisma.tournamentRegistration.findUnique.mockResolvedValue(mockRegistration);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockRegistration);
			expect(prisma.tournamentRegistration.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { tournamentCategory: true, player: true, team: true },
			});
		});
	});

	describe('update', () => {
		it('should update a tournament registration', async () => {
			const dto: UpdateTournamentRegistrationDto = { playerId: 2 };
			const updatedRegistration = { ...mockRegistration, playerId: 2 };
			prisma.tournamentRegistration.update.mockResolvedValue(updatedRegistration);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedRegistration);
			expect(prisma.tournamentRegistration.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a tournament registration', async () => {
			prisma.tournamentRegistration.delete.mockResolvedValue(mockRegistration);

			const result = await repository.remove(1);

			expect(result).toEqual(mockRegistration);
			expect(prisma.tournamentRegistration.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
