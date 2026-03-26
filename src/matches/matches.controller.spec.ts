import { Test, TestingModule } from '@nestjs/testing';
import { MatchesController } from './matches.controller';
import { MatchesService } from './matches.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';
import { MatchStatus } from './entities/match.entity';

describe('MatchesController', () => {
	let controller: MatchesController;
	let service: jest.Mocked<MatchesService>;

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
		const module: TestingModule = await Test.createTestingModule({
			controllers: [MatchesController],
			providers: [
				{
					provide: MatchesService,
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

		controller = module.get<MatchesController>(MatchesController);
		service = module.get(MatchesService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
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
			service.create.mockResolvedValue(mockMatch);

			const result = await controller.create(dto);

			expect(result).toEqual(mockMatch);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of matches', async () => {
			service.findAll.mockResolvedValue([mockMatch]);

			const result = await controller.findAll();

			expect(result).toEqual([mockMatch]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a match by id', async () => {
			service.findOne.mockResolvedValue(mockMatch);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockMatch);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a match', async () => {
			const dto: UpdateMatchDto = { round: 2 };
			const updatedMatch = { ...mockMatch, round: 2 };
			service.update.mockResolvedValue(updatedMatch);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedMatch);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a match', async () => {
			service.remove.mockResolvedValue(mockMatch);

			const result = await controller.remove('1');

			expect(result).toEqual(mockMatch);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
