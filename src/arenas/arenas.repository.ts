import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateArenaDto } from './dto/create-arena.dto';
import { UpdateArenaDto } from './dto/update-arena.dto';

@Injectable()
export class ArenasRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreateArenaDto) {
		const { address, ...arenaData } = data;

		return this.prisma.arena.create({
			data: {
				...arenaData,
				...(address && {
					address: { create: address },
				}),
			},
			include: { address: true },
		});
	}

	findAll() {
		return this.prisma.arena.findMany({ include: { address: true } });
	}

	findOne(id: number) {
		return this.prisma.arena.findUnique({
			where: { id },
			include: { address: true },
		});
	}

	update(id: number, data: UpdateArenaDto) {
		const { address, ...arenaData } = data;

		return this.prisma.arena.update({
			where: { id },
			data: {
				...arenaData,
				...(address && {
					address: { upsert: { create: address, update: address } },
				}),
			},
			include: { address: true },
		});
	}

	remove(id: number) {
		return this.prisma.arena.delete({ where: { id } });
	}
}
