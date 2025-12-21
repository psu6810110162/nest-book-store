import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BookCategoryService } from './book-category.service';
import { BookCategory } from './entities/book-category.entity';

describe('BookCategoryService', () => {
  let service: BookCategoryService;
  const mockRepo = {};

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BookCategoryService,
        { provide: getRepositoryToken(BookCategory), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<BookCategoryService>(BookCategoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
