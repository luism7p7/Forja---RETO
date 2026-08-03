import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { ValueObject } from '../common/value-object';

interface MoneyProps {
  amount: number;
  currency: string;
}

const CURRENCY_REGEX = /^[A-Z]{3}$/;
const DEFAULT_CURRENCY = 'USD';

/**
 * Value Object que representa un monto monetario junto con su moneda (ISO 4217).
 */
export class Money extends ValueObject<MoneyProps> {
  private constructor(props: MoneyProps) {
    super(props);
  }

  get amount(): number {
    return this.props.amount;
  }

  get currency(): string {
    return this.props.currency;
  }

  public add(money: Money): Result<Money, string> {
    if (money.currency !== this.currency) {
      return Result.fail<Money, string>(
        'No se pueden sumar montos con monedas distintas.',
      );
    }
    return Money.create(this.amount + money.amount, this.currency);
  }

  public static create(
    amount: number,
    currency: string = DEFAULT_CURRENCY,
  ): Result<Money, string> {
    const guardResult = Guard.againstNullOrUndefined(amount, 'amount');
    if (guardResult.isFailure) {
      return Result.fail<Money, string>(guardResult.getError());
    }

    if (!Number.isFinite(amount)) {
      return Result.fail<Money, string>('El monto debe ser un número válido.');
    }

    const rangeResult = Guard.inRange(
      amount,
      0,
      Number.MAX_SAFE_INTEGER,
      'amount',
    );
    if (rangeResult.isFailure) {
      return Result.fail<Money, string>(rangeResult.getError());
    }

    const normalizedCurrency = currency.trim().toUpperCase();
    if (!CURRENCY_REGEX.test(normalizedCurrency)) {
      return Result.fail<Money, string>(
        'La moneda debe seguir el formato ISO 4217 (3 letras).',
      );
    }

    return Result.ok<Money, string>(
      new Money({ amount, currency: normalizedCurrency }),
    );
  }
}
