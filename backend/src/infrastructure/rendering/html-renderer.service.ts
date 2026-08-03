import {
  DOCUMENT_TYPE_LABELS,
  DocumentType,
} from '../../domain/document/document-type.enum';
import { DocumentGenerationContext } from '../../application/ai/context-builder.service';

export interface RenderedHtml {
  html: string;
}

const FOLIO_PREFIXES: Record<DocumentType, string> = {
  [DocumentType.QUOTE]: 'COT',
  [DocumentType.PROPOSAL]: 'PRO',
  [DocumentType.DATASHEET]: 'FT',
  [DocumentType.TENDER]: 'LIC',
};

const DATE_FORMATTER = new Intl.DateTimeFormat('es-ES', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
});

/**
 * Servicio puro encargado de transformar el contenido generado por la IA,
 * junto con los datos ya calculados del documento, en un documento HTML
 * completo y con estructura profesional, listo para convertirse a PDF.
 * El encabezado, los datos del cliente, la tabla de ítems y los totales se
 * renderizan de forma determinística a partir del dominio (nunca los
 * improvisa la IA), evitando totales inconsistentes o inventados.
 */
export class HtmlRendererService {
  public render(
    content: string,
    context: DocumentGenerationContext,
  ): RenderedHtml {
    const { configuration, client, company, products } = context;
    const typeLabel = DOCUMENT_TYPE_LABELS[configuration.type];
    const folio = `${FOLIO_PREFIXES[configuration.type]}-${configuration.id
      .replace(/-/g, '')
      .slice(0, 8)
      .toUpperCase()}`;
    const issueDate = DATE_FORMATTER.format(new Date(configuration.createdAt));

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<style>${STYLES}</style>
</head>
<body>
  <header class="doc-header">
    <div class="brand">
      <span class="brand-mark">Forja</span>
      <span class="brand-suffix">AI Studio</span>
    </div>
    <div class="doc-meta">
      <span class="doc-type-badge">${escapeHtml(typeLabel)}</span>
      <table class="doc-meta-table">
        <tr><td>Folio</td><td>${escapeHtml(folio)}</td></tr>
        <tr><td>Fecha de emisión</td><td>${escapeHtml(issueDate)}</td></tr>
      </table>
    </div>
  </header>

  ${renderClientSection(client, company)}

  <section class="doc-body">
    ${content}
  </section>

  ${renderItemsTable(products)}

  ${renderTotals(configuration)}

  <footer class="doc-footer">
    Documento generado por Forja AI Studio.
  </footer>
</body>
</html>`;

    return { html };
  }
}

function renderClientSection(
  client: DocumentGenerationContext['client'],
  company: DocumentGenerationContext['company'],
): string {
  if (!client) return '';

  const rows: Array<[string, string]> = [
    ['Cliente', client.name],
    ...(company ? ([['Empresa', company.name]] as [string, string][]) : []),
    ['Email', client.email],
    ['Teléfono', client.phone],
    ...(client.taxId
      ? ([['RFC / Tax ID', client.taxId]] as [string, string][])
      : []),
    ...(client.address
      ? ([['Dirección', client.address]] as [string, string][])
      : []),
  ];

  return `
  <section class="doc-client">
    <h2 class="section-title">Datos del cliente</h2>
    <dl class="client-grid">
      ${rows
        .map(
          ([label, value]) =>
            `<dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd>`,
        )
        .join('')}
    </dl>
  </section>`;
}

function renderItemsTable(
  products: DocumentGenerationContext['products'],
): string {
  if (products.length === 0) return '';

  const currency = products[0]?.currency ?? '';

  return `
  <section>
    <h2 class="section-title">Detalle de productos y servicios</h2>
    <table class="items-table">
      <thead>
        <tr>
          <th class="col-description">Descripción</th>
          <th class="col-qty">Cantidad</th>
          <th class="col-money">Precio unitario</th>
          <th class="col-money">Subtotal</th>
        </tr>
      </thead>
      <tbody>
        ${products
          .map(
            (item, index) => `
        <tr class="${index % 2 === 1 ? 'row-alt' : ''}">
          <td class="col-description">${escapeHtml(item.description)}</td>
          <td class="col-qty">${item.quantity}</td>
          <td class="col-money">${formatMoney(item.unitPrice, item.currency)}</td>
          <td class="col-money">${formatMoney(item.subtotal, item.currency)}</td>
        </tr>`,
          )
          .join('')}
      </tbody>
    </table>
    <p class="currency-note">Montos expresados en ${escapeHtml(currency)}.</p>
  </section>`;
}

function renderTotals(
  configuration: DocumentGenerationContext['configuration'],
): string {
  return `
  <section class="totals-wrapper">
    <table class="totals-table">
      <tr><td>Subtotal</td><td>${formatMoney(configuration.subtotal, configuration.currency)}</td></tr>
      <tr><td>Impuestos</td><td>${formatMoney(configuration.taxTotal, configuration.currency)}</td></tr>
      <tr><td>Descuentos</td><td>${formatMoney(configuration.discountTotal, configuration.currency)}</td></tr>
      <tr class="total-row"><td>Total</td><td>${formatMoney(configuration.total, configuration.currency)}</td></tr>
    </table>
  </section>`;
}

function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency}`;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const STYLES = `
  :root {
    --brand: #EA580C;
    --brand-light: #FFF7ED;
    --ink-900: #18181B;
    --ink-700: #3F3F46;
    --ink-500: #71717A;
    --ink-300: #D4D4D8;
    --ink-100: #F4F4F5;
    --ink-50: #FAFAFA;
    --steel-700: #334155;
  }
  * { box-sizing: border-box; }
  body {
    font-family: 'Segoe UI', Arial, sans-serif;
    color: var(--ink-900);
    margin: 0;
    padding: 40px 48px;
    font-size: 13px;
    line-height: 1.55;
  }
  .doc-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 3px solid var(--brand);
    padding-bottom: 16px;
    margin-bottom: 24px;
  }
  .brand-mark { color: var(--brand); font-size: 22px; font-weight: 700; }
  .brand-suffix { color: var(--ink-700); font-size: 22px; font-weight: 300; margin-left: 4px; }
  .doc-meta { text-align: right; }
  .doc-type-badge {
    display: inline-block;
    background: var(--brand-light);
    color: var(--brand);
    font-weight: 600;
    font-size: 13px;
    padding: 4px 12px;
    border-radius: 999px;
    margin-bottom: 8px;
  }
  .doc-meta-table { border-collapse: collapse; margin-left: auto; }
  .doc-meta-table td { padding: 1px 0 1px 12px; font-size: 12px; color: var(--ink-500); text-align: right; }
  .doc-meta-table td:last-child { color: var(--ink-900); font-weight: 600; }

  .section-title {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--steel-700);
    margin: 0 0 8px;
  }

  .doc-client { margin-bottom: 20px; }
  .client-grid {
    display: grid;
    grid-template-columns: max-content 1fr max-content 1fr;
    column-gap: 12px;
    row-gap: 4px;
    margin: 0;
    background: var(--ink-50);
    border: 1px solid var(--ink-100);
    border-radius: 8px;
    padding: 12px 16px;
  }
  .client-grid dt { color: var(--ink-500); font-weight: 600; }
  .client-grid dd { margin: 0; color: var(--ink-900); }

  .doc-body { margin-bottom: 24px; }
  .doc-body p { margin: 0 0 10px; }
  .doc-body h2, .doc-body h3 { color: var(--ink-900); }
  .doc-body ul { margin: 0 0 10px; padding-left: 20px; }

  .items-table { width: 100%; border-collapse: collapse; margin: 8px 0 4px; }
  .items-table th {
    background: var(--steel-700);
    color: white;
    text-align: left;
    font-size: 12px;
    padding: 8px 10px;
  }
  .items-table td { padding: 8px 10px; border-bottom: 1px solid var(--ink-100); }
  .items-table .row-alt { background: var(--ink-50); }
  .col-qty { text-align: center; width: 80px; }
  .col-money { text-align: right; width: 130px; }
  .currency-note { color: var(--ink-500); font-size: 11px; margin: 0 0 20px; }

  .totals-wrapper { display: flex; justify-content: flex-end; margin-bottom: 24px; }
  .totals-table { border-collapse: collapse; width: 260px; }
  .totals-table td { padding: 6px 10px; font-size: 13px; }
  .totals-table td:first-child { color: var(--ink-500); }
  .totals-table td:last-child { text-align: right; font-weight: 600; }
  .totals-table .total-row td {
    border-top: 2px solid var(--brand);
    font-size: 16px;
    font-weight: 700;
    color: var(--brand);
    padding-top: 10px;
  }

  .doc-footer {
    border-top: 1px solid var(--ink-100);
    padding-top: 12px;
    color: var(--ink-500);
    font-size: 11px;
    text-align: center;
  }

  table { width: 100%; border-collapse: collapse; }
`;
