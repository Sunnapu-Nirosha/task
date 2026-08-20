import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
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
