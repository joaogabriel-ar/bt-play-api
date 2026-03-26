import { PartialType } from '@nestjs/swagger';
import { CreateMatchParticipantDto } from './create-match-participant.dto';

export class UpdateMatchParticipantDto extends PartialType(CreateMatchParticipantDto) {}
