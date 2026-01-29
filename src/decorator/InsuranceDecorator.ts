import { CreditApplication } from '../factory/CreditApplication';
import { CreditApplicationDecorator } from './CreditApplicationDecorator';

export class InsuranceDecorator extends CreditApplicationDecorator {
  constructor(application: CreditApplication) {
    super(application);
  }

  public submit(): void {
    this.addInsurance();
    super.submit();
  }

  private addInsurance(): void {
    console.log('Adding insurance to the application...');
  }
}
