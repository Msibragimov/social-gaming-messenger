import { Injectable } from '@nestjs/common';
import { User } from '@prisma/client';
import { PublicUser } from '@sgm/shared';

@Injectable()
export class UsersService {
  toPublic(user: User): PublicUser {
    return {
      id: user.id,
      username: user.username,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl,
      birthYear: user.birthYear,
      createdAt: user.createdAt.toISOString(),
    };
  }
}
