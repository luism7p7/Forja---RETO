import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { ValueObject } from '../common/value-object';

interface TaxIdProps {
  value: string;
}

const TAX_ID_REGEX = /^[A-Z0-9-]{5,20}$/;

/**
 * Value Object que representa un identificador fiscal/tributario genérico
 * (ej. RFC, NIT, CUIT, EIN), sin acoplarse a las reglas de un país específico.
 */
export class TaxId extends ValueObject<TaxIdProps> {
  private constructor(props: TaxIdProps) {
    super(props);
  }

  get value(): string {
    return this.props.value;
  }

  public static create(taxId: string): Result<TaxId, string> {
    const guardResult = Guard.againstNullOrUndefined(taxId, 'taxId');
    if (guardResult.isFailure) {
      return Result.fail<TaxId, string>(guardResult.getError());
    }

    const normalized = taxId.trim().toUpperCase();

    const emptyResult = Guard.isEmpty(normalized, 'taxId');
    if (emptyResult.isFailure) {
      return Result.fail<TaxId, string>(emptyResult.getError());
    }

    if (!TAX_ID_REGEX.test(normalized)) {
      return Result.fail<TaxId, string>(
        'El formato del identificador fiscal no es válido.',
      );
    }

    return Result.ok<TaxId, string>(new TaxId({ value: normalized }));
  }
}
