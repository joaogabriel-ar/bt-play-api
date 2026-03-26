import { Injectable } from '@nestjs/common';
import { TournamentsRepository } from './tournaments.repository';
import { CreateTournamentDto } from './dto/create-tournament.dto';
import { UpdateTournamentDto } from './dto/update-tournament.dto';

@Injectable()
export class TournamentsService {
	constructor(private readonly tournamentsRepository: TournamentsRepository) {}

	create(createTournamentDto: CreateTournamentDto) {
		return this.tournamentsRepository.create(createTournamentDto);
	}

	findAll() {
		return this.tournamentsRepository.findAll();
	}

	findOne(id: number) {
		return this.tournamentsRepository.findOne(id);
	}

	update(id: number, updateTournamentDto: UpdateTournamentDto) {
		return this.tournamentsRepository.update(id, updateTournamentDto);
	}

	remove(id: number) {
		return this.tournamentsRepository.remove(id);
	}
}
