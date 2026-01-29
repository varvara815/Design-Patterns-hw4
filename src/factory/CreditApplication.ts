import { Component } from '../mediator/Component';

export abstract class CreditApplication extends Component {
  public abstract submit(): void;
}
