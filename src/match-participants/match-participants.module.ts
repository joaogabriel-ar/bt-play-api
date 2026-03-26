import { Module } from '@nestjs/common';
import { MatchParticipantsService } from './match-participants.service';
import { MatchParticipantsController } from './match-participants.controller';
import { MatchParticipantsRepository } from './match-participants.repository';

@Module({
	controllers: [MatchParticipantsController],
	providers: [MatchParticipantsService, MatchParticipantsRepository],
})
export class MatchParticipantsModule {}
