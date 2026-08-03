import puppeteer from 'puppeteer';

export interface GeneratedPdf {
  pdf: Uint8Array;
}

/**
 * Servicio encargado de transformar el HTML renderizado en un documento
 * PDF real, utilizando Chromium headless (Puppeteer).
 */
export class PdfGeneratorService {
  public async generate(html: string): Promise<GeneratedPdf> {
    let browser: Awaited<ReturnType<typeof puppeteer.launch>> | undefined;

    try {
      browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });

      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: 'load' });
      const pdf = await page.pdf({
        format: 'A4',
        margin: { top: '20mm', bottom: '18mm', left: '14mm', right: '14mm' },
        displayHeaderFooter: true,
        headerTemplate: '<span></span>',
        footerTemplate:
          '<div style="width:100%;font-size:9px;color:#71717A;text-align:center;font-family:Arial,sans-serif;">' +
          'Página <span class="pageNumber"></span> de <span class="totalPages"></span>' +
          '</div>',
      });

      return { pdf };
    } catch {
      throw new Error('No se pudo generar el PDF del documento.');
    } finally {
      await browser?.close();
    }
  }
}
