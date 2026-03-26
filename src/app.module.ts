import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TournamentsModule } from './tournaments/tournaments.module';
import { UsersModule } from './users/users.module';
import { ArenasModule } from './arenas/arenas.module';
import { PlayersModule } from './players/players.module';
import { TeamsModule } from './teams/teams.module';
import { MatchesModule } from './matches/matches.module';
import { CategoriesModule } from './categories/categories.module';
import { TournamentCategoriesModule } from './tournament-categories/tournament-categories.module';
import { TournamentRegistrationsModule } from './tournament-registrations/tournament-registrations.module';
import { MatchParticipantsModule } from './match-participants/match-participants.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';

@Module({
	imports: [
		ConfigModule.forRoot(),
		PrismaModule,
		TournamentsModule,
		UsersModule,
		ArenasModule,
		PlayersModule,
		TeamsModule,
		MatchesModule,
		CategoriesModule,
		TournamentCategoriesModule,
		TournamentRegistrationsModule,
		MatchParticipantsModule,
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
