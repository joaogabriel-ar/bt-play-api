import { Test, TestingModule } from '@nestjs/testing';
import { MatchParticipantsController } from './match-participants.controller';
import { MatchParticipantsService } from './match-participants.service';
import { CreateMatchParticipantDto } from './dto/create-match-participant.dto';
import { UpdateMatchParticipantDto } from './dto/update-match-participant.dto';

describe('MatchParticipantsController', () => {
	let controller: MatchParticipantsController;
	let service: jest.Mocked<MatchParticipantsService>;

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
		const module: TestingModule = await Test.createTestingModule({
			controllers: [MatchParticipantsController],
			providers: [
				{
					provide: MatchParticipantsService,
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

		controller = module.get<MatchParticipantsController>(MatchParticipantsController);
		service = module.get(MatchParticipantsService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create a match participant', async () => {
			const dto: CreateMatchParticipantDto = {
				matchId: 1,
				position: 1,
				playerId: 1,
			};
			service.create.mockResolvedValue(mockParticipant);

			const result = await controller.create(dto);

			expect(result).toEqual(mockParticipant);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of match participants', async () => {
			service.findAll.mockResolvedValue([mockParticipant]);

			const result = await controller.findAll();

			expect(result).toEqual([mockParticipant]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a match participant by id', async () => {
			service.findOne.mockResolvedValue(mockParticipant);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockParticipant);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a match participant', async () => {
			const dto: UpdateMatchParticipantDto = { score: 10 };
			const updatedParticipant = { ...mockParticipant, score: 10 };
			service.update.mockResolvedValue(updatedParticipant);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedParticipant);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a match participant', async () => {
			service.remove.mockResolvedValue(mockParticipant);

			const result = await controller.remove('1');

			expect(result).toEqual(mockParticipant);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
