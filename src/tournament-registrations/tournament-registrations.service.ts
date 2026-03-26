import { Injectable } from '@nestjs/common';
import { TournamentRegistrationsRepository } from './tournament-registrations.repository';
import { CreateTournamentRegistrationDto } from './dto/create-tournament-registration.dto';
import { UpdateTournamentRegistrationDto } from './dto/update-tournament-registration.dto';

@Injectable()
export class TournamentRegistrationsService {
	constructor(private readonly tournamentRegistrationsRepository: TournamentRegistrationsRepository) {}

	create(createTournamentRegistrationDto: CreateTournamentRegistrationDto) {
		return this.tournamentRegistrationsRepository.create(createTournamentRegistrationDto);
	}

	findAll() {
		return this.tournamentRegistrationsRepository.findAll();
	}

	findOne(id: number) {
		return this.tournamentRegistrationsRepository.findOne(id);
	}

	update(id: number, updateTournamentRegistrationDto: UpdateTournamentRegistrationDto) {
		return this.tournamentRegistrationsRepository.update(id, updateTournamentRegistrationDto);
	}

	remove(id: number) {
		return this.tournamentRegistrationsRepository.remove(id);
	}
}
