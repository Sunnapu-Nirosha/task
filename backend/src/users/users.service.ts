import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async loginAsGuest(username: string) {
    let user = await this.prisma.user.findUnique({
      where: { username },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: { username, theme: 'light' },
      });
    }

    return user;
  }

  async updateTheme(id: string, theme: string) {
    return this.prisma.user.update({
      where: { id },
      data: { theme },
    });
  }

  async getUser(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }
}
