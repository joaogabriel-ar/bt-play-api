import { Module } from '@nestjs/common';
import { TournamentCategoriesService } from './tournament-categories.service';
import { TournamentCategoriesController } from './tournament-categories.controller';
import { TournamentCategoriesRepository } from './tournament-categories.repository';

@Module({
	controllers: [TournamentCategoriesController],
	providers: [TournamentCategoriesService, TournamentCategoriesRepository],
})
export class TournamentCategoriesModule {}
