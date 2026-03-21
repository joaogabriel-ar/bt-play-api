import { Injectable } from '@nestjs/common';
import { ArenasRepository } from './arenas.repository';
import { CreateArenaDto } from './dto/create-arena.dto';
import { UpdateArenaDto } from './dto/update-arena.dto';

@Injectable()
export class ArenasService {
	constructor(private readonly arenasRepository: ArenasRepository) {}

	create(createArenaDto: CreateArenaDto) {
		return this.arenasRepository.create(createArenaDto);
	}

	findAll() {
		return this.arenasRepository.findAll();
	}

	findOne(id: number) {
		return this.arenasRepository.findOne(id);
	}

	update(id: number, updateArenaDto: UpdateArenaDto) {
		return this.arenasRepository.update(id, updateArenaDto);
	}

	remove(id: number) {
		return this.arenasRepository.remove(id);
	}
}
