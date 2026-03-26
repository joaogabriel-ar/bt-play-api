import { Test, TestingModule } from '@nestjs/testing';
import { MatchParticipantsService } from './match-participants.service';
import { MatchParticipantsRepository } from './match-participants.repository';
import { CreateMatchParticipantDto } from './dto/create-match-participant.dto';
import { UpdateMatchParticipantDto } from './dto/update-match-participant.dto';

describe('MatchParticipantsService', () => {
	let service: MatchParticipantsService;
	let repository: jest.Mocked<MatchParticipantsRepository>;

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
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				MatchParticipantsService,
				{
					provide: MatchParticipantsRepository,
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

		service = module.get<MatchParticipantsService>(MatchParticipantsService);
		repository = module.get(MatchParticipantsRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should create a match participant', async () => {
			const dto: CreateMatchParticipantDto = {
				matchId: 1,
				position: 1,
				playerId: 1,
			};
			repository.create.mockResolvedValue(mockParticipant);

			const result = await service.create(dto);

			expect(result).toEqual(mockParticipant);
			expect(repository.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return all match participants', async () => {
			repository.findAll.mockResolvedValue([mockParticipant]);

			const result = await service.findAll();

			expect(result).toEqual([mockParticipant]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a match participant by id', async () => {
			repository.findOne.mockResolvedValue(mockParticipant);

			const result = await service.findOne(1);

			expect(result).toEqual(mockParticipant);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a match participant', async () => {
			const dto: UpdateMatchParticipantDto = { score: 10 };
			const updatedParticipant = { ...mockParticipant, score: 10 };
			repository.update.mockResolvedValue(updatedParticipant);

			const result = await service.update(1, dto);

			expect(result).toEqual(updatedParticipant);
			expect(repository.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a match participant', async () => {
			repository.remove.mockResolvedValue(mockParticipant);

			const result = await service.remove(1);

			expect(result).toEqual(mockParticipant);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
