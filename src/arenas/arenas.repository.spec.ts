import { Test, TestingModule } from '@nestjs/testing';
import { ArenasRepository } from './arenas.repository';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArenaDto } from './dto/create-arena.dto';
import { UpdateArenaDto } from './dto/update-arena.dto';

describe('ArenasRepository', () => {
	let repository: ArenasRepository;
	let prisma: {
		arena: {
			create: jest.Mock;
			findMany: jest.Mock;
			findUnique: jest.Mock;
			update: jest.Mock;
			delete: jest.Mock;
		};
	};

	const mockAddress = {
		id: 1,
		street: 'Rua das Flores',
		number: '123',
		complement: null,
		neighborhood: 'Centro',
		city: 'São Paulo',
		state: 'SP',
		zipCode: '01001-000',
		arenaId: 1,
	};

	const mockArena = {
		id: 1,
		name: 'Arena BT Sports',
		ownerId: 1,
		phone: '(11) 99999-8888',
		cnpj: '12.345.678/0001-90',
		createdAt: new Date(),
		address: mockAddress,
	};

	beforeEach(async () => {
		prisma = {
			arena: {
				create: jest.fn(),
				findMany: jest.fn(),
				findUnique: jest.fn(),
				update: jest.fn(),
				delete: jest.fn(),
			},
		};

		const module: TestingModule = await Test.createTestingModule({
			providers: [
				ArenasRepository,
				{ provide: PrismaService, useValue: prisma },
			],
		}).compile();

		repository = module.get<ArenasRepository>(ArenasRepository);
	});

	it('should be defined', () => {
		expect(repository).toBeDefined();
	});

	describe('create', () => {
		it('should create an arena with address', async () => {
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
			prisma.arena.create.mockResolvedValue(mockArena);

			const result = await repository.create(dto);

			expect(result).toEqual(mockArena);
			expect(prisma.arena.create).toHaveBeenCalledWith({
				data: {
					name: 'Arena BT Sports',
					ownerId: 1,
					phone: '(11) 99999-8888',
					address: {
						create: dto.address,
					},
				},
				include: { address: true },
			});
		});

		it('should create an arena without address', async () => {
			const dto: CreateArenaDto = {
				name: 'Arena BT Sports',
				ownerId: 1,
			};
			const arenaWithoutAddress = { ...mockArena, address: null };
			prisma.arena.create.mockResolvedValue(arenaWithoutAddress);

			const result = await repository.create(dto);

			expect(result).toEqual(arenaWithoutAddress);
			expect(prisma.arena.create).toHaveBeenCalledWith({
				data: {
					name: 'Arena BT Sports',
					ownerId: 1,
				},
				include: { address: true },
			});
		});
	});

	describe('findAll', () => {
		it('should return all arenas with address included', async () => {
			prisma.arena.findMany.mockResolvedValue([mockArena]);

			const result = await repository.findAll();

			expect(result).toEqual([mockArena]);
			expect(prisma.arena.findMany).toHaveBeenCalledWith({
				include: { address: true },
			});
		});
	});

	describe('findOne', () => {
		it('should return an arena by id with address included', async () => {
			prisma.arena.findUnique.mockResolvedValue(mockArena);

			const result = await repository.findOne(1);

			expect(result).toEqual(mockArena);
			expect(prisma.arena.findUnique).toHaveBeenCalledWith({
				where: { id: 1 },
				include: { address: true },
			});
		});
	});

	describe('update', () => {
		it('should update an arena with address upsert', async () => {
			const address = {
				street: 'Rua Nova',
				number: '456',
				neighborhood: 'Jardim',
				city: 'São Paulo',
				state: 'SP',
				zipCode: '02002-000',
			};
			const dto: UpdateArenaDto = {
				name: 'Updated Arena',
				address,
			};
			const updatedArena = { ...mockArena, name: 'Updated Arena' };
			prisma.arena.update.mockResolvedValue(updatedArena);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedArena);
			expect(prisma.arena.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: {
					name: 'Updated Arena',
					address: {
						upsert: { create: address, update: address },
					},
				},
				include: { address: true },
			});
		});

		it('should update an arena without address', async () => {
			const dto: UpdateArenaDto = { name: 'Updated Arena' };
			const updatedArena = { ...mockArena, name: 'Updated Arena' };
			prisma.arena.update.mockResolvedValue(updatedArena);

			const result = await repository.update(1, dto);

			expect(result).toEqual(updatedArena);
			expect(prisma.arena.update).toHaveBeenCalledWith({
				where: { id: 1 },
				data: { name: 'Updated Arena' },
				include: { address: true },
			});
		});
	});

	describe('remove', () => {
		it('should delete an arena', async () => {
			prisma.arena.delete.mockResolvedValue(mockArena);

			const result = await repository.remove(1);

			expect(result).toEqual(mockArena);
			expect(prisma.arena.delete).toHaveBeenCalledWith({
				where: { id: 1 },
			});
		});
	});
});
