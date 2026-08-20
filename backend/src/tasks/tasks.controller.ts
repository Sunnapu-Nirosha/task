import { Controller, Get, Post, Body, Patch, Param, Delete, Headers, UnauthorizedException } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  private extractUserId(headers: any): string {
    const userId = headers['x-user-id'];
    if (!userId) {
      throw new UnauthorizedException('x-user-id header is required');
    }
    return userId;
  }

  @Post()
  create(@Headers() headers: any, @Body() createTaskDto: any) {
    const userId = this.extractUserId(headers);
    return this.tasksService.create(userId, createTaskDto);
  }

  @Get()
  findAll(@Headers() headers: any) {
    const userId = this.extractUserId(headers);
    return this.tasksService.findAll(userId);
  }

  @Get(':id')
  findOne(@Headers() headers: any, @Param('id') id: string) {
    const userId = this.extractUserId(headers);
    return this.tasksService.findOne(id, userId);
  }

  @Patch(':id')
  update(@Headers() headers: any, @Param('id') id: string, @Body() updateTaskDto: any) {
    const userId = this.extractUserId(headers);
    return this.tasksService.update(id, userId, updateTaskDto);
  }

  @Delete(':id')
  remove(@Headers() headers: any, @Param('id') id: string) {
    const userId = this.extractUserId(headers);
    return this.tasksService.remove(id, userId);
  }
}
