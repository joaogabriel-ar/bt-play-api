import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMatchParticipantDto } from './dto/create-match-participant.dto';
import { UpdateMatchParticipantDto } from './dto/update-match-participant.dto';

@Injectable()
export class MatchParticipantsRepository {
	constructor(private readonly prisma: PrismaService) {}

	create(data: CreateMatchParticipantDto) {
		return this.prisma.matchParticipant.create({ data });
	}

	findAll() {
		return this.prisma.matchParticipant.findMany({
			include: { match: true, player: true, team: true },
		});
	}

	findOne(id: number) {
		return this.prisma.matchParticipant.findUnique({
			where: { id },
			include: { match: true, player: true, team: true },
		});
	}

	update(id: number, data: UpdateMatchParticipantDto) {
		return this.prisma.matchParticipant.update({ where: { id }, data });
	}

	remove(id: number) {
		return this.prisma.matchParticipant.delete({ where: { id } });
	}
}
