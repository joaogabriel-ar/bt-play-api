import { PartialType } from '@nestjs/swagger';
import { CreateTournamentRegistrationDto } from './create-tournament-registration.dto';

export class UpdateTournamentRegistrationDto extends PartialType(CreateTournamentRegistrationDto) {}
