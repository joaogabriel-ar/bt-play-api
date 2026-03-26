import { Test, TestingModule } from '@nestjs/testing';
import { MatchParticipantsRepository } from './match-participants.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMatchParticipantDto } from './dto/create-match-participant.dto';
import { UpdateMatchParticipantDto } from './dto/update-match-participant.dto';

describe('MatchParticipantsRepository', () => {
	let repository: MatchParticipantsRepository;
	let prisma: {
		matchParticipant: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockParticipant = {
		id: 1,
		matchId: 1,
		position: 1,
		playerId: 1,
		teamId: null,
		score: null,
		isWinner: false,
	};

	beforeEach(async () => {
		prisma = {
			matchParticipant: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				MatchParticipantsRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<MatchParticipantsRepository>(MatchParticipantsRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create a match participant', async () => {
			const dto: CreateMatchParticipantDto = {
				matchId: 1,
				position: 1,
				playerId: 1,
			};
			prisma.matchParticipant.create.mockResolvedValue(mockParticipant);

			const result = await repository.create(dto);

			expect(result).toEqual(mockParticipant);
			expect(prisma.matchParticipant.create).toHaveBeenCalledWith({ data: dto });
		});
	});

	describe('findAll', () => {
		it('should return all match participants', async () => {
			prisma.matchParticipant.findMany.mockResolvedValue([mockParticipant]);

			const result = await repository.findAll();

			expect(result).toEqual([mockParticipant]);
			expect(prisma.matchParticipant.findMany).toHaveBeenCalledWith({
				include: { match: true, player: true, team: true },
			});
		});
	});

	describe('findOne', () => {
		it('should return a match participant by id', async () => {
			prisma.matchParticipant.findUnique.mockResolvedValue(mockParticipant);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockParticipant);
			expect(prisma.matchParticipant.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { match: true, player: true, team: true },
			});
		});
	});

	describe('update', () => {
		it('should update a match participant', async () => {
			const dto: UpdateMatchParticipantDto = { score: 10 };
			const updatedParticipant = { ...mockParticipant, score: 10 };
			prisma.matchParticipant.update.mockResolvedValue(updatedParticipant);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedParticipant);
			expect(prisma.matchParticipant.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: dto,
			});
		});
	});

	describe('remove', () => {
		it('should delete a match participant', async () => {
			prisma.matchParticipant.delete.mockResolvedValue(mockParticipant);

			const result = await repository.remove(1);

			expect(result).toEqual(mockParticipant);
			expect(prisma.matchParticipant.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
