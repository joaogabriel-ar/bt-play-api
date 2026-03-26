import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { UpdateTournamentDto } from './dto/update-tournament.dto';

@Injectable()
export class TournamentsRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreateTournamentDto) {
		return this.prisma.tournament.create({ data });
	}

	findAll() {
		return this.prisma.tournament.findMany({ include: { arena: true, categories: true } });
	}

	findOne(id: number) {
		return this.prisma.tournament.findUnique({ where: { id }, include: { arena: true, categories: true } });
	}

	update(id: number, data: UpdateTournamentDto) {
		return this.prisma.tournament.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.tournament.delete({ where: { id } });
	}
}
