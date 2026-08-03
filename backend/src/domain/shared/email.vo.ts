import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { ValueObject } from '../common/value-object';

interface EmailProps {
  value: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Value Object que representa una dirección de correo electrónico válida.
 */
export class Email extends ValueObject<EmailProps> {
  private constructor(props: EmailProps) {
    super(props);
  }

  get value(): string {
    return this.props.value;
  }

  public static create(email: string): Result<Email, string> {
    const guardResult = Guard.againstNullOrUndefined(email, 'email');
    if (guardResult.isFailure) {
      return Result.fail<Email, string>(guardResult.getError());
    }

    const normalized = email.trim().toLowerCase();

    const emptyResult = Guard.isEmpty(normalized, 'email');
    if (emptyResult.isFailure) {
      return Result.fail<Email, string>(emptyResult.getError());
    }

    if (!EMAIL_REGEX.test(normalized)) {
      return Result.fail<Email, string>('El formato del email no es válido.');
    }

    return Result.ok<Email, string>(new Email({ value: normalized }));
  }
}
