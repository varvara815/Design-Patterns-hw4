import { CreditApplication } from './CreditApplication';
import { ApplicationEvents, Mediator } from '../mediator/Mediator';

export class MortgageApplication extends CreditApplication {
  constructor(mediator: Mediator) {
    super(mediator);
  }
  public submit(): void {
    console.log('Submitting mortgage application...');
    this.mediator.notify(this, ApplicationEvents.SUBMIT);
  }
}
