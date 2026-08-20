import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    loginAsGuest(username: string): Promise<{
        id: string;
        username: string;
        theme: string;
        createdAt: Date;
    }>;
    updateTheme(id: string, theme: string): Promise<{
        id: string;
        username: string;
        theme: string;
        createdAt: Date;
    }>;
    getUser(id: string): Promise<{
        id: string;
        username: string;
        theme: string;
        createdAt: Date;
    } | null>;
}
