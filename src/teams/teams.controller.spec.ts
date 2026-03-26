import { Test, TestingModule } from '@nestjs/testing';
import { TeamsController } from './teams.controller';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

describe('TeamsController', () => {
	let controller: TeamsController;
	let service: jest.Mocked<TeamsService>;

	const mockTeam = {
		id: 1,
		player1Id: 1,
		player2Id: 2,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			controllers: [TeamsController],
			providers: [
				{
					provide: TeamsService,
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

		controller = module.get<TeamsController>(TeamsController);
		service = module.get(TeamsService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create a team', async () => {
			const dto: CreateTeamDto = {
				player1Id: 1,
				player2Id: 2,
			};
			service.create.mockResolvedValue(mockTeam);

			const result = await controller.create(dto);

			expect(result).toEqual(mockTeam);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of teams', async () => {
			service.findAll.mockResolvedValue([mockTeam]);

			const result = await controller.findAll();

			expect(result).toEqual([mockTeam]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a team by id', async () => {
			service.findOne.mockResolvedValue(mockTeam);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockTeam);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a team', async () => {
			const dto: UpdateTeamDto = { player1Id: 3 };
			const updatedTeam = { ...mockTeam, player1Id: 3 };
			service.update.mockResolvedValue(updatedTeam);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedTeam);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove a team', async () => {
			service.remove.mockResolvedValue(mockTeam);

			const result = await controller.remove('1');

			expect(result).toEqual(mockTeam);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
