import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamsRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreateTeamDto) {
		return this.prisma.team.create({ data });
	}

	findAll() {
		return this.prisma.team.findMany({ include: { player1: true, player2: true } });
	}

	findOne(id: number) {
		return this.prisma.team.findUnique({ where: { id }, include: { player1: true, player2: true } });
	}

	update(id: number, data: UpdateTeamDto) {
		return this.prisma.team.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.team.delete({ where: { id } });
	}
}
