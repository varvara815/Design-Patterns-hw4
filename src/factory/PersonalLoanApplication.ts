import { CreditApplication } from './CreditApplication';
import { ApplicationEvents, Mediator } from '../mediator/Mediator';

export class PersonalLoanApplication extends CreditApplication {
  constructor(mediator: Mediator) {
    super(mediator);
  }

  public submit(): void {
    console.log('Submitting personal loan application...');
    this.mediator.notify(this, ApplicationEvents.SUBMIT);
  }
}
