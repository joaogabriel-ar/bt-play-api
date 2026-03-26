import { Module } from '@nestjs/common';
import { TournamentRegistrationsService } from './tournament-registrations.service';
import { TournamentRegistrationsController } from './tournament-registrations.controller';
import { TournamentRegistrationsRepository } from './tournament-registrations.repository';

@Module({
	controllers: [TournamentRegistrationsController],
	providers: [TournamentRegistrationsService, TournamentRegistrationsRepository],
})
export class TournamentRegistrationsModule {}
