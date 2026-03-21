import { Injectable } from '@nestjs/common';
import { PlayersRepository } from './players.repository';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';

@Injectable()
export class PlayersService {
	constructor(private readonly playersRepository: PlayersRepository) {}

	create(createPlayerDto: CreatePlayerDto) {
		return this.playersRepository.create(createPlayerDto);
	}

	findAll() {
		return this.playersRepository.findAll();
	}

	findOne(id: number) {
		return this.playersRepository.findOne(id);
	}

	update(id: number, updatePlayerDto: UpdatePlayerDto) {
		return this.playersRepository.update(id, updatePlayerDto);
	}

	remove(id: number) {
		return this.playersRepository.remove(id);
	}
}
