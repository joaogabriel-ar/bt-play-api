import { Test, TestingModule } from '@nestjs/testing';
import { ArenasController } from './arenas.controller';
import { ArenasService } from './arenas.service';
import { CreateArenaDto } from './dto/create-arena.dto';
import { UpdateArenaDto } from './dto/update-arena.dto';

describe('ArenasController', () => {
	let controller: ArenasController;
	let service: jest.Mocked<ArenasService>;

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
			controllers: [ArenasController],
			providers: [
				{
					provide: ArenasService,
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

		controller = module.get<ArenasController>(ArenasController);
		service = module.get(ArenasService);
	});

	it('should be defined', () => {
		expect(controller).toBeDefined();
	});

	describe('create', () => {
		it('should create an arena', async () => {
			const dto: CreateArenaDto = {
				name: 'Arena BT Sports',
				ownerId: 1,
				phone: '(11) 99999-8888',
				address: {
					street: 'Rua das Flores',
					number: '123',
					neighborhood: 'Centro',
					city: 'São Paulo',
					state: 'SP',
					zipCode: '01001-000',
				},
			};
			service.create.mockResolvedValue(mockArena);

			const result = await controller.create(dto);

			expect(result).toEqual(mockArena);
			expect(service.create).toHaveBeenCalledWith(dto);
		});
	});

	describe('findAll', () => {
		it('should return an array of arenas', async () => {
			service.findAll.mockResolvedValue([mockArena]);

			const result = await controller.findAll();

			expect(result).toEqual([mockArena]);
			expect(service.findAll).toHaveBeenCalled();
		});
	});

	describe('findOne', () => {
		it('should return an arena by id', async () => {
			service.findOne.mockResolvedValue(mockArena);

			const result = await controller.findOne('1');

			expect(result).toEqual(mockArena);
			expect(service.findOne).toHaveBeenCalledWith(1);
		});
	});

	describe('update', () => {
		it('should update an arena', async () => {
			const dto: UpdateArenaDto = { name: 'Updated Arena' };
			const updatedArena = { ...mockArena, name: 'Updated Arena' };
			service.update.mockResolvedValue(updatedArena);

			const result = await controller.update('1', dto);

			expect(result).toEqual(updatedArena);
			expect(service.update).toHaveBeenCalledWith(1, dto);
		});
	});

	describe('remove', () => {
		it('should remove an arena', async () => {
			service.remove.mockResolvedValue(mockArena);

			const result = await controller.remove('1');

			expect(result).toEqual(mockArena);
			expect(service.remove).toHaveBeenCalledWith(1);
		});
	});
});
