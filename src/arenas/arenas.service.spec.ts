import { Test, TestingModule } from '@nestjs/testing';
import { ArenasService } from './arenas.service';
import { ArenasRepository } from './arenas.repository';
import { CreateArenaDto } from './dto/create-arena.dto';
import { UpdateArenaDto } from './dto/update-arena.dto';

describe('ArenasService', () => {
	let service: ArenasService;
	let repository: jest.Mocked<ArenasRepository>;

	const mockArena = {
		id: 1,
		name: 'Arena BT Sports',
		ownerId: 1,
		phone: '(11) 99999-8888',
		cnpj: '12.345.678/0001-90',
		createdAt: new Date(),
		address: {
			id: 1,
			street: 'Rua das Flores',
			number: '123',
			complement: null,
			neighborhood: 'Centro',
			city: 'São Paulo',
			state: 'SP',
			zipCode: '01001-000',
			arenaId: 1,
		},
	};

	beforeEach(async () => {
		const module: TestingModule = await Test.createTestingModule({
			providers: [
				ArenasService,
				{
					provide: ArenasRepository,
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

		service = module.get<ArenasService>(ArenasService);
		repository = module.get(ArenasRepository);
	});

	it('should be defined', () => {
		expect(service).toBeDefined();
	});

	describe('create', () => {
		it('should create an arena', async () => {
			const dto: CreateArenaDto = {
				name: 'Arena BT Sports',
				ownerId: 1,
				address: {
					street: 'Rua das Flores',
					number: '123',
					neighborhood: 'Centro',
					city: 'São Paulo',
					state: 'SP',
					zipCode: '01001-000',
				},
			};
			repository.create.mockResolvedValue(mockArena);

			const result = await service.create(dto);

			expect(result).toEqual(mockArena);
			expect(repository.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return all arenas', async () => {
			repository.findAll.mockResolvedValue([mockArena]);

			const result = await service.findAll();

			expect(result).toEqual([mockArena]);
			expect(repository.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return an arena by id', async () => {
			repository.findOne.mockResolvedValue(mockArena);

			const result = await service.findOne(1);

			expect(result).toEqual(mockArena);
			expect(repository.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update an arena', async () => {
			const dto: UpdateArenaDto = { name: 'Updated Arena' };
			const updatedArena = { ...mockArena, name: 'Updated Arena' };
			repository.update.mockResolvedValue(updatedArena);

			const result = await service.update(1, dto);

			expect(result).toEqual(updatedArena);
			expect(repository.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove an arena', async () => {
			repository.remove.mockResolvedValue(mockArena);

			const result = await service.remove(1);

			expect(result).toEqual(mockArena);
			expect(repository.remove).toHaveBeenCalledWith(1);
		});
	});
});
