import { Injectable } from '@nestjs/common';
import { TournamentCategoriesRepository } from './tournament-categories.repository';
import { CreateTournamentCategoryDto } from './dto/create-tournament-category.dto';
import { UpdateTournamentCategoryDto } from './dto/update-tournament-category.dto';

@Injectable()
export class TournamentCategoriesService {
	constructor(private readonly tournamentCategoriesRepository: TournamentCategoriesRepository) {}

	create(createTournamentCategoryDto: CreateTournamentCategoryDto) {
		return this.tournamentCategoriesRepository.create(createTournamentCategoryDto);
	}

	findAll() {
		return this.tournamentCategoriesRepository.findAll();
	}

	findOne(id: number) {
		return this.tournamentCategoriesRepository.findOne(id);
	}

	update(id: number, updateTournamentCategoryDto: UpdateTournamentCategoryDto) {
		return this.tournamentCategoriesRepository.update(id, updateTournamentCategoryDto);
	}

	remove(id: number) {
		return this.tournamentCategoriesRepository.remove(id);
	}
}
