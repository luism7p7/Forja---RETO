import { UniqueEntityID } from '../../../domain/common/unique-entity-id';
import { DocumentType } from '../../../domain/document/document-type.enum';
import { Document } from '../../../domain/document/document.entity';
import { DocumentRepository } from '../../../domain/document/document.repository';
import { Money } from '../../../domain/shared/money.vo';
import { AIGatewayService } from '../../../infrastructure/ai/ai-gateway.service';
import { HtmlRendererService } from '../../../infrastructure/rendering/html-renderer.service';
import { PdfGeneratorService } from '../../../infrastructure/rendering/pdf-generator.service';
import { ContextBuilderService } from '../../ai/context-builder.service';
import { OutputFormatterService } from '../../ai/output-formatter.service';
import { PromptBuilderService } from '../../ai/prompt-builder.service';
import { ResponseValidatorService } from '../../ai/response-validator.service';
import { GenerateDocumentUseCase } from './generate-document.use-case';

describe('GenerateDocumentUseCase', () => {
  const buildDocument = () => {
    const document = Document.create({
      clientId: new UniqueEntityID(),
      templateId: new UniqueEntityID(),
      type: DocumentType.QUOTE,
      currency: 'USD',
    }).getValue();

    document.addItem({
      catalogItemId: new UniqueEntityID(),
      description: 'Servicio',
      quantity: 1,
      unitPrice: Money.create(100, 'USD').getValue(),
    });

    return document;
  };

  const buildMocks = (document: Document | null) => {
    const findById = jest.fn().mockResolvedValue(document);
    const save = jest.fn().mockResolvedValue(undefined);
    const buildContext = jest.fn().mockResolvedValue({
      client: null,
      company: null,
      products: [],
      template: null,
      configuration: null,
    });
    const buildPrompt = jest
      .fn()
      .mockReturnValue({ system: 'system', user: 'user' });
    const generateContent = jest
      .fn()
      .mockResolvedValue({ content: 'Contenido generado por la IA.' });
    const validate = jest.fn().mockReturnValue({ isValid: true, errors: [] });
    const format = jest
      .fn()
      .mockReturnValue({ content: 'Contenido generado por la IA.' });
    const render = jest.fn().mockReturnValue({ html: '<html></html>' });
    const pdf = new Uint8Array([1, 2, 3]);
    const generatePdf = jest.fn().mockResolvedValue({ pdf });

    const documentRepository = {
      findById,
      findAll: jest.fn(),
      save,
      delete: jest.fn(),
    } as unknown as DocumentRepository;

    const contextBuilderService = {
      build: buildContext,
    } as unknown as ContextBuilderService;

    const promptBuilderService = {
      build: buildPrompt,
    } as unknown as PromptBuilderService;

    const aiGatewayService = {
      generate: generateContent,
    } as unknown as AIGatewayService;

    const responseValidatorService = {
      validate,
    } as unknown as ResponseValidatorService;

    const outputFormatterService = {
      format,
    } as unknown as OutputFormatterService;

    const htmlRendererService = {
      render,
    } as unknown as HtmlRendererService;

    const pdfGeneratorService = {
      generate: generatePdf,
    } as unknown as PdfGeneratorService;

    return {
      findById,
      save,
      buildContext,
      generateContent,
      generatePdf,
      pdf,
      documentRepository,
      contextBuilderService,
      promptBuilderService,
      aiGatewayService,
      responseValidatorService,
      outputFormatterService,
      htmlRendererService,
      pdfGeneratorService,
    };
  };

  const buildUseCase = (mocks: ReturnType<typeof buildMocks>) =>
    new GenerateDocumentUseCase(
      mocks.documentRepository,
      mocks.contextBuilderService,
      mocks.promptBuilderService,
      mocks.aiGatewayService,
      mocks.responseValidatorService,
      mocks.outputFormatterService,
      mocks.htmlRendererService,
      mocks.pdfGeneratorService,
    );

  it('ejecuta el pipeline completo y guarda el documento con el PDF generado', async () => {
    const document = buildDocument();
    const mocks = buildMocks(document);
    const useCase = buildUseCase(mocks);

    const result = await useCase.execute({
      documentId: document.id.toString(),
    });

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().document).toBe(document);
    expect(result.getValue().pdf).toBe(mocks.pdf);
    expect(document.pdf).toBe(mocks.pdf);
    expect(mocks.save).toHaveBeenCalledWith(document);
    expect(mocks.buildContext).toHaveBeenCalledWith({
      documentId: document.id.toString(),
    });
    expect(mocks.generatePdf).toHaveBeenCalledWith('<html></html>');
  });

  it('falla si el documento no existe, sin invocar el resto del pipeline', async () => {
    const mocks = buildMocks(null);
    const useCase = buildUseCase(mocks);

    const result = await useCase.execute({
      documentId: new UniqueEntityID().toString(),
    });

    expect(result.isFailure).toBe(true);
    expect(result.getError()).toBe('Documento no encontrado.');
    expect(mocks.buildContext).not.toHaveBeenCalled();
    expect(mocks.save).not.toHaveBeenCalled();
  });

  it('propaga el error si el AI Gateway falla', async () => {
    const document = buildDocument();
    const mocks = buildMocks(document);
    mocks.generateContent.mockRejectedValue(
      new Error('Tiempo de espera agotado al comunicarse con OpenRouter.'),
    );
    const useCase = buildUseCase(mocks);

    await expect(
      useCase.execute({ documentId: document.id.toString() }),
    ).rejects.toThrow(
      'Tiempo de espera agotado al comunicarse con OpenRouter.',
    );

    expect(mocks.save).not.toHaveBeenCalled();
  });
});
