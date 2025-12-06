import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Idea } from './entities/idea.entity';
import { CreateIdeaDto } from './dto/create-idea.dto';

@Injectable()
export class IdeasService {
  constructor(
    @InjectRepository(Idea)
    private readonly ideasRepository: Repository<Idea>,
  ) {}

  async create(createIdeaDto: CreateIdeaDto) {
    const idea = this.ideasRepository.create({
      ...createIdeaDto,
    });

    const saved = await this.ideasRepository.save(idea);
    return saved;
  }

  async findAll() {
    return this.ideasRepository.find();
  }
}
