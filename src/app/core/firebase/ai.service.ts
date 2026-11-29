import { inject, Service } from '@angular/core';
import { getTemplateGenerativeModel } from 'firebase/ai';
import type { Content, TemplateGenerativeModel, TemplateRequest } from 'firebase/ai';
import { ConfigService } from './config.service';

@Service()
export class AiService {
  #configService = inject(ConfigService);
  #templateModel: TemplateGenerativeModel | null = null;

  private getTemplateModel(): TemplateGenerativeModel {
    if (!this.#templateModel) {
      this.#templateModel = getTemplateGenerativeModel(this.#configService.aiBackend);
    }
    return this.#templateModel;
  }

  async generateResponse(request: TemplateRequest): Promise<Content | undefined> {
    const result = await this.getTemplateModel().generateContent(request);
    const response = result.response;

    const firstContent = (response.candidates || []).find((c) => c.content.parts.length > 0);
    return firstContent?.content;
  }

  async generateInlineData(request: TemplateRequest): Promise<string> {
    const result = await this.getTemplateModel().generateContent(request);
    const response = result.response;

    const parts = response.inlineDataParts();
    if (!parts) {
      return '';
    }

    const imagePart = parts.find((part) => !!part.inlineData);
    if (!imagePart?.inlineData) {
      return '';
    }

    const { mimeType, data } = imagePart.inlineData;
    return `data:${mimeType};base64,${data}`;
  }
}
