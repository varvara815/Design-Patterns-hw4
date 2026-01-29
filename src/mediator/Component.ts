import { Mediator } from './Mediator';

export class Component {
  public mediator: Mediator;

  constructor(mediator: Mediator) {
    this.mediator = mediator;
  }
}
