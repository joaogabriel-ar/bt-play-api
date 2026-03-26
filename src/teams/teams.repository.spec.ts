import { Test, TestingModule } from '@nestjs/testing';
import { TeamsRepository } from './teams.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

describe('TeamsRepository', () => {
	let repository: TeamsRepository;
	let prisma: {
		team: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockTeam = {
		id: 1,
		player1Id: 1,
		player2Id: 2,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		prisma = {
			team: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TeamsRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<TeamsRepository>(TeamsRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a team', async () => {
			const dto: CreateTeamDto = {
				player1Id: 1,
				player2Id: 2,
			};
			prisma.team.create.mockResolvedValue(mockTeam);

			const result = await repository.create(dto);

			expect(result).toEqual(mockTeam);
			expect(prisma.team.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all teams', async () => {
			prisma.team.findMany.mockResolvedValue([mockTeam]);

			const result = await repository.findAll();

			expect(result).toEqual([mockTeam]);
			expect(prisma.team.findMany).toHaveBeenCalledWith({
				include: { player1: true, player2: true },
			});
		});
	});

	describe('findOne', () => {
		it('should return a team by id', async () => {
			prisma.team.findUnique.mockResolvedValue(mockTeam);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockTeam);
			expect(prisma.team.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { player1: true, player2: true },
			});
		});
	});

	describe('update', () => {
		it('should update a team', async () => {
			const dto: UpdateTeamDto = { player1Id: 3 };
			const updatedTeam = { ...mockTeam, player1Id: 3 };
			prisma.team.update.mockResolvedValue(updatedTeam);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedTeam);
			expect(prisma.team.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a team', async () => {
			prisma.team.delete.mockResolvedValue(mockTeam);

			const result = await repository.remove(1);

			expect(result).toEqual(mockTeam);
			expect(prisma.team.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
