import { AggregateRoot } from '../common/aggregate-root';
import { Guard } from '../common/guard';
import { Result } from '../common/result';
import { UniqueEntityID } from '../common/unique-entity-id';

export interface TemplateProps {
  name: string;
  description: string;
  content: string;
  version: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTemplateProps {
  name: string;
  description: string;
  content: string;
  version?: number;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

/**
 * Aggregate Root que representa una Plantilla: el documento base
 * reutilizable a partir del cual se generan documentos comerciales.
 */
export class Template extends AggregateRoot<TemplateProps> {
  private constructor(props: TemplateProps, id?: UniqueEntityID) {
    super(props, id);
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string {
    return this.props.description;
  }

  get content(): string {
    return this.props.content;
  }

  get version(): number {
    return this.props.version;
  }

  get isActive(): boolean {
    return this.props.isActive;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public static create(
    props: CreateTemplateProps,
    id?: UniqueEntityID,
  ): Result<Template, string> {
    const guardResult = Guard.againstNullOrUndefinedBulk([
      { argument: props.name, argumentName: 'name' },
      { argument: props.description, argumentName: 'description' },
      { argument: props.content, argumentName: 'content' },
    ]);
    if (guardResult.isFailure) {
      return Result.fail<Template, string>(guardResult.getError());
    }

    const nameResult = Guard.isEmpty(props.name, 'name');
    if (nameResult.isFailure) {
      return Result.fail<Template, string>(nameResult.getError());
    }

    const now = new Date();

    const template = new Template(
      {
        name: props.name.trim(),
        description: props.description.trim(),
        content: props.content,
        version: props.version ?? 1,
        isActive: props.isActive ?? true,
        createdAt: props.createdAt ?? now,
        updatedAt: props.updatedAt ?? now,
      },
      id,
    );

    return Result.ok<Template, string>(template);
  }
}
