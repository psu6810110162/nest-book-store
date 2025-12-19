import { PartialType } from '@nestjs/mapped-types'; // หรือ @nestjs/swagger
import { CreateBookCategoryDto } from './create-book-category.dto';

export class UpdateBookCategoryDto extends PartialType(CreateBookCategoryDto) {}