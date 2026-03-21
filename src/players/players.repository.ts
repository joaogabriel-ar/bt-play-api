import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

@Injectable()
export class PlayersRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreatePlayerDto) {
		return this.prisma.player.create({ data });
	}

	findAll() {
		return this.prisma.player.findMany({ include: { user: true } });
	}

	findOne(id: number) {
		return this.prisma.player.findUnique({
			where: { id },
			include: { user: true },
		});
	}

	update(id: number, data: UpdatePlayerDto) {
		return this.prisma.player.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.player.delete({ where: { id } });
	}
}
