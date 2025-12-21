import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepo: Repository<Book>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}
  async create(createBookDto: CreateBookDto) {
    const book = this.bookRepo.create(createBookDto);
    return await this.bookRepo.save(book);
  }

  async findAll() {
    return await this.bookRepo.find({
      relations: ['category', 'likedBy'], 
    });
  }

  async findOne(id: string) {
    const book = await this.bookRepo.findOne({
      where: { id },
      relations: ['category', 'likedBy'],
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

  async toggleLike(id: string, userId: string) {
    const book = await this.findOne(id);
    const likedBy = book.likedBy || [];

    const user = await this.userRepo.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User not found');

    const already = likedBy.find((u: User) => u.id === userId);

    if (already) {
      // Unlike
      book.likedBy = likedBy.filter((u: User) => u.id !== userId);
      book.likeCount = Math.max(0, book.likeCount - 1);
    } else {
      // Like
      book.likedBy = [...likedBy, user];
      book.likeCount = (book.likeCount || 0) + 1;
    }

    return await this.bookRepo.save(book);
  }
} 