import { Template } from './template.entity';

describe('Template', () => {
  it('crea una plantilla válida con valores por defecto', () => {
    const result = Template.create({
      name: '  Cotización estándar  ',
      description: '  Plantilla base  ',
      content: '<div>{{content}}</div>',
    });

    expect(result.isSuccess).toBe(true);
    expect(result.getValue().name).toBe('Cotización estándar');
    expect(result.getValue().description).toBe('Plantilla base');
    expect(result.getValue().version).toBe(1);
    expect(result.getValue().isActive).toBe(true);
  });

  it('respeta version e isActive cuando se proveen', () => {
    const template = Template.create({
      name: 'Cotización estándar',
      description: 'Plantilla base',
      content: '<div></div>',
      version: 3,
      isActive: false,
    }).getValue();

    expect(template.version).toBe(3);
    expect(template.isActive).toBe(false);
  });

  it('rechaza un nombre vacío', () => {
    const result = Template.create({
      name: '   ',
      description: 'Plantilla base',
      content: '<div></div>',
    });

    expect(result.isFailure).toBe(true);
  });
});
