import { Injectable } from '@nestjs/common';
import { MatchParticipantsRepository } from './match-participants.repository';
import { CreateMatchParticipantDto } from './dto/create-match-participant.dto';
import { UpdateMatchParticipantDto } from './dto/update-match-participant.dto';

@Injectable()
export class MatchParticipantsService {
	constructor(private readonly matchParticipantsRepository: MatchParticipantsRepository) {}

	create(createMatchParticipantDto: CreateMatchParticipantDto) {
		return this.matchParticipantsRepository.create(createMatchParticipantDto);
	}

	findAll() {
		return this.matchParticipantsRepository.findAll();
	}

	findOne(id: number) {
		return this.matchParticipantsRepository.findOne(id);
	}

	update(id: number, updateMatchParticipantDto: UpdateMatchParticipantDto) {
		return this.matchParticipantsRepository.update(id, updateMatchParticipantDto);
	}

	remove(id: number) {
		return this.matchParticipantsRepository.remove(id);
	}
}
