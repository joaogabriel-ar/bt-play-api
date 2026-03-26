import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTournamentRegistrationDto } from './dto/create-tournament-registration.dto';
import { UpdateTournamentRegistrationDto } from './dto/update-tournament-registration.dto';

@Injectable()
export class TournamentRegistrationsRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreateTournamentRegistrationDto) {
		return this.prisma.tournamentRegistration.create({ data });
	}

	findAll() {
		return this.prisma.tournamentRegistration.findMany({
			include: { tournamentCategory: true, player: true, team: true },
		});
	}

	findOne(id: number) {
		return this.prisma.tournamentRegistration.findUnique({
			where: { id },
			include: { tournamentCategory: true, player: true, team: true },
		});
	}

	update(id: number, data: UpdateTournamentRegistrationDto) {
		return this.prisma.tournamentRegistration.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.tournamentRegistration.delete({ where: { id } });
	}
}
