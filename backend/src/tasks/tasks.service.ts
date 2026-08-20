import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, data: { title: string; description?: string; status?: string; priority?: string; dueDate?: Date }) {
    return this.prisma.task.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId: string) {
    const task = await this.prisma.task.findFirst({
      where: { id, userId },
    });
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async update(id: string, userId: string, data: { title?: string; description?: string; status?: string; priority?: string; dueDate?: Date }) {
    const task = await this.findOne(id, userId); // Ensure it belongs to user
    return this.prisma.task.update({
      where: { id: task.id },
      data,
    });
  }

  async remove(id: string, userId: string) {
    const task = await this.findOne(id, userId);
    return this.prisma.task.delete({
      where: { id: task.id },
    });
  }
}
