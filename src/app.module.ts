import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TournamentsModule } from './tournaments/tournaments.module';
import { UsersModule } from './users/users.module';
import { ArenasModule } from './arenas/arenas.module';
import { PlayersModule } from './players/players.module';
import { TeamsModule } from './teams/teams.module';
import { MatchesModule } from './matches/matches.module';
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
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
