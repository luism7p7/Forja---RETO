import { ApiProperty } from '@nestjs/swagger';
import { DocumentResponseDto } from './document-response.dto';

/**
 * Representación pública del resultado de la generación de un Documento.
 * Expone el PDF como base64 en lugar del Uint8Array crudo del dominio,
 * para que sea consumible por un cliente HTTP estándar.
 */
export class GenerateDocumentResponseDto {
  @ApiProperty({
    description: 'Documento generado, en su representación pública.',
    type: DocumentResponseDto,
  })
  document!: DocumentResponseDto;

  @ApiProperty({
    description: 'PDF generado, codificado en base64.',
    example: 'JVBERi0xLjQKJ...',
  })
  pdfBase64!: string;
}
