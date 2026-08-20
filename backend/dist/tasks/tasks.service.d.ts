import { PrismaService } from '../prisma/prisma.service';
export declare class TasksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(userId: string, data: {
        title: string;
        description?: string;
        status?: string;
        priority?: string;
        dueDate?: Date;
    }): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string | null;
        status: string;
        priority: string;
        dueDate: Date | null;
        updatedAt: Date;
        userId: string;
    }>;
    findAll(userId: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string | null;
        status: string;
        priority: string;
        dueDate: Date | null;
        updatedAt: Date;
        userId: string;
    }[]>;
    findOne(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string | null;
        status: string;
        priority: string;
        dueDate: Date | null;
        updatedAt: Date;
        userId: string;
    }>;
    update(id: string, userId: string, data: {
        title?: string;
        description?: string;
        status?: string;
        priority?: string;
        dueDate?: Date;
    }): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string | null;
        status: string;
        priority: string;
        dueDate: Date | null;
        updatedAt: Date;
        userId: string;
    }>;
    remove(id: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        description: string | null;
        status: string;
        priority: string;
        dueDate: Date | null;
        updatedAt: Date;
        userId: string;
    }>;
}
