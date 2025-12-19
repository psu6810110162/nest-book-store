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
    private readonly bookRepo: Repository<Book>,
  ) {}

  async create(createBookDto: CreateBookDto) {
    const book = this.bookRepo.create(createBookDto);
    return await this.bookRepo.save(book);
  }

  async findAll() {
    return await this.bookRepo.find({
      relations: ['category'], 
    });
  }

  async findOne(id: string) {
    const book = await this.bookRepo.findOne({
      where: { id },
      relations: ['category'],
    });
    if (!book) throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    return book;
  }

  async update(id: string, updateBookDto: UpdateBookDto) {
    const book = await this.findOne(id);
    const updated = Object.assign(book, updateBookDto);
    return await this.bookRepo.save(updated);
  }

  async remove(id: string) {
    const book = await this.findOne(id);
    return await this.bookRepo.remove(book);
  }

  async incrementLikes(id: string) {
    const book = await this.findOne(id);
    book.likeCount = Number(book.likeCount) + 1;
    return await this.bookRepo.save(book);
  }
}