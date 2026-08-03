import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { Result } from '../../../domain/common/result';
import { UniqueEntityID } from '../../../domain/common/unique-entity-id';
import { ContextBuilderService } from '../../ai/context-builder.service';
import { PromptBuilderService } from '../../ai/prompt-builder.service';
import { ResponseValidatorService } from '../../ai/response-validator.service';
import { OutputFormatterService } from '../../ai/output-formatter.service';
import { AIGatewayService } from '../../../infrastructure/ai/ai-gateway.service';
import { HtmlRendererService } from '../../../infrastructure/rendering/html-renderer.service';
import { PdfGeneratorService } from '../../../infrastructure/rendering/pdf-generator.service';

export interface GenerateDocumentRequest {
  documentId: string;
}

export interface GenerateDocumentResponse {
  document: Document;
  pdf: Uint8Array;
}

/**
 * Orquestador principal del pipeline completo de generación de documentos.
 * En esta Work Order únicamente queda definida su estructura pública y sus
 * dependencias: no implementa todavía ninguna lógica de generación.
 */
export class GenerateDocumentUseCase {
  constructor(
    private readonly documentRepository: DocumentRepository,
    private readonly contextBuilderService: ContextBuilderService,
    private readonly promptBuilderService: PromptBuilderService,
    private readonly aiGatewayService: AIGatewayService,
    private readonly responseValidatorService: ResponseValidatorService,
    private readonly outputFormatterService: OutputFormatterService,
    private readonly htmlRendererService: HtmlRendererService,
    private readonly pdfGeneratorService: PdfGeneratorService,
  ) {}

  public async execute(
    request: GenerateDocumentRequest,
  ): Promise<Result<GenerateDocumentResponse, string>> {
    const document = await this.documentRepository.findById(
      new UniqueEntityID(request.documentId),
    );

    if (!document) {
      return Result.fail<GenerateDocumentResponse, string>(
        'Documento no encontrado.',
      );
    }

    const context = await this.contextBuilderService.build({
      documentId: document.id.toString(),
    });

    const prompt = this.promptBuilderService.build(context);

    const generatedContent = await this.aiGatewayService.generate(prompt);

    const validation = this.responseValidatorService.validate(
      generatedContent.content,
    );
    void validation;

    const formattedOutput = this.outputFormatterService.format(
      generatedContent.content,
    );

    const renderedHtml = this.htmlRendererService.render(
      formattedOutput.content,
      context,
    );

    const generatedPdf = await this.pdfGeneratorService.generate(
      renderedHtml.html,
    );

    document.setPdf(generatedPdf.pdf);
    await this.documentRepository.save(document);

    return Result.ok<GenerateDocumentResponse, string>({
      document,
      pdf: generatedPdf.pdf,
    });
  }
}
