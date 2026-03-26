import { Injectable } from '@nestjs/common';
import { MatchesRepository } from './matches.repository';
import { CreateMatchDto } from './dto/create-match.dto';
import { UpdateMatchDto } from './dto/update-match.dto';

@Injectable()
export class MatchesService {
	constructor(private readonly matchesRepository: MatchesRepository) {}

	create(createMatchDto: CreateMatchDto) {
		return this.matchesRepository.create(createMatchDto);
	}

	findAll() {
		return this.matchesRepository.findAll();
	}

	findOne(id: number) {
		return this.matchesRepository.findOne(id);
	}

	update(id: number, updateMatchDto: UpdateMatchDto) {
		return this.matchesRepository.update(id, updateMatchDto);
	}

	remove(id: number) {
		return this.matchesRepository.remove(id);
	}
}
