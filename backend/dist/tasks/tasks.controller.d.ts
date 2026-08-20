import { TasksService } from './tasks.service';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    private extractUserId;
    create(headers: any, createTaskDto: any): Promise<{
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
    findAll(headers: any): Promise<{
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
    findOne(headers: any, id: string): Promise<{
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
    update(headers: any, id: string, updateTaskDto: any): Promise<{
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
    remove(headers: any, id: string): Promise<{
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
