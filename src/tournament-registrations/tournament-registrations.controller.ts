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
import { TournamentRegistrationsService } from './tournament-registrations.service';
import { CreateTournamentRegistrationDto } from './dto/create-tournament-registration.dto';
import { UpdateTournamentRegistrationDto } from './dto/update-tournament-registration.dto';

@ApiTags('tournament-registrations')
@Controller('tournament-registrations')
export class TournamentRegistrationsController {
	constructor(private readonly tournamentRegistrationsService: TournamentRegistrationsService) {}

	@Post()
	create(@Body() createTournamentRegistrationDto: CreateTournamentRegistrationDto) {
		return this.tournamentRegistrationsService.create(createTournamentRegistrationDto);
	}

	@Get()
	findAll() {
		return this.tournamentRegistrationsService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.tournamentRegistrationsService.findOne(+id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTournamentRegistrationDto: UpdateTournamentRegistrationDto) {
		return this.tournamentRegistrationsService.update(+id, updateTournamentRegistrationDto);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.tournamentRegistrationsService.remove(+id);
	}
}
