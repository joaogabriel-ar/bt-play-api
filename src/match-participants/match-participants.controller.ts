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
import { MatchParticipantsService } from './match-participants.service';
import { CreateMatchParticipantDto } from './dto/create-match-participant.dto';
import { UpdateMatchParticipantDto } from './dto/update-match-participant.dto';

@ApiTags('match-participants')
@Controller('match-participants')
export class MatchParticipantsController {
	constructor(private readonly matchParticipantsService: MatchParticipantsService) {}

	@Post()
	create(@Body() createMatchParticipantDto: CreateMatchParticipantDto) {
		return this.matchParticipantsService.create(createMatchParticipantDto);
	}

	@Get()
	findAll() {
		return this.matchParticipantsService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.matchParticipantsService.findOne(+id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateMatchParticipantDto: UpdateMatchParticipantDto) {
		return this.matchParticipantsService.update(+id, updateMatchParticipantDto);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.matchParticipantsService.remove(+id);
	}
}
