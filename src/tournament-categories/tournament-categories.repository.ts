import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTournamentCategoryDto } from './dto/create-tournament-category.dto';
import { UpdateTournamentCategoryDto } from './dto/update-tournament-category.dto';

@Injectable()
export class TournamentCategoriesRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreateTournamentCategoryDto) {
		return this.prisma.tournamentCategory.create({ data });
	}

	findAll() {
		return this.prisma.tournamentCategory.findMany({ include: { tournament: true, category: true } });
	}

	findOne(id: number) {
		return this.prisma.tournamentCategory.findUnique({ where: { id }, include: { tournament: true, category: true } });
	}

	update(id: number, data: UpdateTournamentCategoryDto) {
		return this.prisma.tournamentCategory.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.tournamentCategory.delete({ where: { id } });
	}
}
