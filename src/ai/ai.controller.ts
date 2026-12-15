import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ClassifyDto } from './dto/classify.dto';
import { AiService } from './ai.service';
@ApiTags('ai') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private ai: AiService) {}
  @Post('classify') classify(@Body() dto: ClassifyDto) { return this.ai.classify(dto.text); }
}
