import { AggregateRoot } from '../common/aggregate-root';
import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { UniqueEntityID } from '../common/unique-entity-id';

export interface PromptProps {
  name: string;
  version: number;
  category: string;
  content: string;
  isActive: boolean;
  createdAt: Date;
}

export interface CreatePromptProps {
  name: string;
  version?: number;
  category: string;
  content: string;
  isActive?: boolean;
  createdAt?: Date;
}

/**
 * Aggregate Root que representa un Prompt versionado del Prompt Registry.
 */
export class Prompt extends AggregateRoot<PromptProps> {
  private constructor(props: PromptProps, id?: UniqueEntityID) {
    super(props, id);
  }

  get name(): string {
    return this.props.name;
  }

  get version(): number {
    return this.props.version;
  }

  get category(): string {
    return this.props.category;
  }

  get content(): string {
    return this.props.content;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  public static create(
    props: CreatePromptProps,
    id?: UniqueEntityID,
  ): Result<Prompt, string> {
    const guardResult = Guard.againstNullOrUndefinedBulk([
      { argument: props.name, argumentName: 'name' },
      { argument: props.category, argumentName: 'category' },
      { argument: props.content, argumentName: 'content' },
    ]);
    if (guardResult.isFailure) {
      return Result.fail<Prompt, string>(guardResult.getError());
    }

    const nameResult = Guard.isEmpty(props.name, 'name');
    if (nameResult.isFailure) {
      return Result.fail<Prompt, string>(nameResult.getError());
    }

    const now = new Date();

    const prompt = new Prompt(
      {
        name: props.name.trim(),
        version: props.version ?? 1,
        category: props.category.trim(),
        content: props.content,
        isActive: props.isActive ?? true,
        createdAt: props.createdAt ?? now,
      },
      id,
    );

    return Result.ok<Prompt, string>(prompt);
  }
}
