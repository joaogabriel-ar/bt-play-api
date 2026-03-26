import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';

@Injectable()
export class MatchesRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreateMatchDto) {
		return this.prisma.match.create({ data });
	}

	findAll() {
		return this.prisma.match.findMany({ include: { participants: true, tournamentCategory: true } });
	}

	findOne(id: number) {
		return this.prisma.match.findUnique({ where: { id }, include: { participants: true, tournamentCategory: true } });
	}

	update(id: number, data: UpdateMatchDto) {
		return this.prisma.match.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.match.delete({ where: { id } });
	}
}
