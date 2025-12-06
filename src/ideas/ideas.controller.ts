import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { IdeasService } from './ideas.service';
import { CreateIdeaDto } from './dto/create-idea.dto';
import { Idea } from './entities/idea.entity';

@ApiTags('Ideas')
@Controller('ideas')
export class IdeasController {
  constructor(private readonly ideasService: IdeasService) {}

  @Post()
  @ApiCreatedResponse({
    description: 'Idea created successfully',
    type: Idea,
  })
  create(@Body() createIdeaDto: CreateIdeaDto) {
    return this.ideasService.create(createIdeaDto);
  }

  @Get()
  @ApiOkResponse({
    description: 'List of all ideas',
    type: [Idea],
  })
  findAll() {
    return this.ideasService.findAll();
  }
}
