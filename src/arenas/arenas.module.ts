import { Module } from '@nestjs/common';
import { ArenasService } from './arenas.service';
import { ArenasController } from './arenas.controller';
import { ArenasRepository } from './arenas.repository';

@Module({
	controllers: [ArenasController],
	providers: [ArenasService, ArenasRepository],
})
export class ArenasModule {}
