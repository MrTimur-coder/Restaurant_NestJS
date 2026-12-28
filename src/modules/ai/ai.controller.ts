import { Body, Controller, Post } from '@nestjs/common';
import AIService from './ai.service.js';
import { AIChatRequestDto } from './dto/index.js';

@Controller()
class AIController {
  constructor(private readonly aiService: AIService) {}

  @Post('chat')
  async askAIRequest(
    @Body() aiChatRequestDto: AIChatRequestDto,
  ): Promise<string> {
    return this.aiService.getResultFromAI(aiChatRequestDto.message);
  }
}

export default AIController;
