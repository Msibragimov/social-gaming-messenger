import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { IsOptional, IsString } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

class BlockDto {
  @IsString()
  userId!: string;
}

class ReportDto {
  @IsOptional()
  @IsString()
  targetId?: string;

  @IsOptional()
  @IsString()
  lobbyId?: string;

  @IsString()
  reason!: string;

  @IsOptional()
  @IsString()
  details?: string;
}

@Controller('moderation')
@UseGuards(JwtAuthGuard)
export class ModerationController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('block')
  async block(
    @Req() req: { user: { userId: string } },
    @Body() dto: BlockDto,
  ) {
    await this.prisma.block.upsert({
      where: {
        blockerId_blockedId: {
          blockerId: req.user.userId,
          blockedId: dto.userId,
        },
      },
      create: { blockerId: req.user.userId, blockedId: dto.userId },
      update: {},
    });
    return { ok: true };
  }

  @Post('report')
  async report(
    @Req() req: { user: { userId: string } },
    @Body() dto: ReportDto,
  ) {
    const report = await this.prisma.report.create({
      data: {
        reporterId: req.user.userId,
        targetId: dto.targetId,
        lobbyId: dto.lobbyId,
        reason: dto.reason,
        details: dto.details,
      },
    });
    return report;
  }
}
