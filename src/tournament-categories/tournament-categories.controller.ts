import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	Delete,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TournamentCategoriesService } from './tournament-categories.service';
import { CreateTournamentCategoryDto } from './dto/create-tournament-category.dto';
import { UpdateTournamentCategoryDto } from './dto/update-tournament-category.dto';

@ApiTags('tournament-categories')
@Controller('tournament-categories')
export class TournamentCategoriesController {
	constructor(private readonly tournamentCategoriesService: TournamentCategoriesService) {}

	@Post()
	create(@Body() createTournamentCategoryDto: CreateTournamentCategoryDto) {
		return this.tournamentCategoriesService.create(createTournamentCategoryDto);
	}

	@Get()
	findAll() {
		return this.tournamentCategoriesService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.tournamentCategoriesService.findOne(+id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTournamentCategoryDto: UpdateTournamentCategoryDto) {
		return this.tournamentCategoriesService.update(+id, updateTournamentCategoryDto);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.tournamentCategoriesService.remove(+id);
	}
}
