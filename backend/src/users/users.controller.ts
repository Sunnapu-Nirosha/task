import { Controller, Post, Body, Patch, Param, Get } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('guest-login')
  loginAsGuest(@Body('username') username: string) {
    if (!username) {
      throw new Error('Username is required');
    }
    return this.usersService.loginAsGuest(username);
  }

  @Patch(':id/theme')
  updateTheme(@Param('id') id: string, @Body('theme') theme: string) {
    return this.usersService.updateTheme(id, theme);
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    return this.usersService.getUser(id);
  }
}
