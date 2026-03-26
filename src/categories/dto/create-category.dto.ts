import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
	SkillLevel,
	Gender,
	AgeGroup,
	MatchType,
} from '../entities/category.entity';

export class CreateCategoryDto {
	@ApiProperty({ enum: SkillLevel, example: SkillLevel.A })
	skillLevel: SkillLevel;

	@ApiProperty({ enum: Gender, example: Gender.MALE })
	gender: Gender;

	@ApiProperty({ enum: AgeGroup, example: AgeGroup.OPEN })
	ageGroup: AgeGroup;

	@ApiProperty({ enum: MatchType, example: MatchType.SINGLES })
	matchType: MatchType;

	@ApiPropertyOptional({ example: 'Category Name' })
	name?: string;
}
