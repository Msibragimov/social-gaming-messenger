import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { IsString } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FriendsService } from './friends.service';

class FriendRequestDto {
  @IsString()
  username!: string;
}

@Controller('friends')
@UseGuards(JwtAuthGuard)
export class FriendsController {
  constructor(private readonly friends: FriendsService) {}

  @Get()
  list(@Req() req: { user: { userId: string } }) {
    return this.friends.list(req.user.userId);
  }

  @Post('request')
  request(
    @Req() req: { user: { userId: string } },
    @Body() dto: FriendRequestDto,
  ) {
    return this.friends.request(req.user.userId, dto.username);
  }

  @Post(':id/accept')
  accept(
    @Req() req: { user: { userId: string } },
    @Param('id') id: string,
  ) {
    return this.friends.accept(req.user.userId, id);
  }
}
