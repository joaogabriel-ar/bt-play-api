import { Test, TestingModule } from '@nestjs/testing';
import { TeamsService } from './teams.service';
import { TeamsRepository } from './teams.repository';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

describe('TeamsService', () => {
	let service: TeamsService;
	let repository: jest.Mocked<TeamsRepository>;

	const mockTeam = {
		id: 1,
		player1Id: 1,
		player2Id: 2,
		createdAt: new Date(),
	};

	beforeEach(async () => {
		jest.clearAllMocks();

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				TeamsService,
				{
					provide: TeamsRepository,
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

		service = module.get<TeamsService>(TeamsService);
		repository = module.get(TeamsRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should create a team', async () => {
			const dto: CreateTeamDto = {
				player1Id: 1,
				player2Id: 2,
			};
			repository.create.mockResolvedValue(mockTeam);

			const result = await service.create(dto);

			expect(repository.create).toHaveBeenCalledWith(dto);
			expect(result).toEqual(mockTeam);
		});
	});

	describe('findAll', () => {
		it('should return all teams', async () => {
			repository.findAll.mockResolvedValue([mockTeam]);

			const result = await service.findAll();

			expect(result).toEqual([mockTeam]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return a team by id', async () => {
			repository.findOne.mockResolvedValue(mockTeam);

			const result = await service.findOne(1);

			expect(result).toEqual(mockTeam);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update a team', async () => {
			const dto: UpdateTeamDto = { player1Id: 3 };
			const updatedTeam = { ...mockTeam, player1Id: 3 };
			repository.update.mockResolvedValue(updatedTeam);

			const result = await service.update(1, dto);

			expect(repository.update).toHaveBeenCalledWith(1, dto);
			expect(result).toEqual(updatedTeam);
		});
	});

	describe('remove', () => {
		it('should remove a team', async () => {
			repository.remove.mockResolvedValue(mockTeam);

			const result = await service.remove(1);

			expect(result).toEqual(mockTeam);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
