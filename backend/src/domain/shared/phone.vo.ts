import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { ValueObject } from '../common/value-object';

interface PhoneProps {
  value: string;
}

const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

/**
 * Value Object que representa un número telefónico válido
 * en un formato internacional simplificado (dígitos, con o sin prefijo +).
 */
export class Phone extends ValueObject<PhoneProps> {
  private constructor(props: PhoneProps) {
    super(props);
  }

  get value(): string {
    return this.props.value;
  }

  public static create(phone: string): Result<Phone, string> {
    const guardResult = Guard.againstNullOrUndefined(phone, 'phone');
    if (guardResult.isFailure) {
      return Result.fail<Phone, string>(guardResult.getError());
    }

    const normalized = phone.trim().replace(/[\s()-]/g, '');

    const emptyResult = Guard.isEmpty(normalized, 'phone');
    if (emptyResult.isFailure) {
      return Result.fail<Phone, string>(emptyResult.getError());
    }

    if (!PHONE_REGEX.test(normalized)) {
      return Result.fail<Phone, string>(
        'El formato del teléfono no es válido.',
      );
    }

    return Result.ok<Phone, string>(new Phone({ value: normalized }));
  }
}
