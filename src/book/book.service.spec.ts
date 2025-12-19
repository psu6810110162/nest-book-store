import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>, // ดึง Repository ของ Book มาใช้
  ) {}

  
  async create(createBookDto: CreateBookDto) {
    const book = this.bookRepo.create(createBookDto); // สร้าง Object หนังสือ
    return await this.bookRepo.save(book);            // บันทึกลง Database
  }

  
  findAll() {
    return this.bookRepo.find({
      relations: ['category'], 
    });
  }

  
  async findOne(id: string) {
    const book = await this.bookRepo.findOne({
      where: { id },
      relations: ['category'],
    });
    if (!book) throw new NotFoundException('ไม่พบหนังสือเล่มนี้');
    return book;
  }

  
  async incrementLikes(id: string) {
    const book = await this.findOne(id);
    book.likeCount = Number(book.likeCount) + 1;
    return this.bookRepo.save(book);
  }

  
}
