import { PartialType } from '@nestjs/swagger';
import { CreateTournamentCategoryDto } from './create-tournament-category.dto';

export class UpdateTournamentCategoryDto extends PartialType(CreateTournamentCategoryDto) {}
