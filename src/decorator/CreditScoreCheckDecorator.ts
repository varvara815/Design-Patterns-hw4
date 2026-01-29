import { CreditApplication } from '../factory/CreditApplication';
import { ApplicationEvents } from '../mediator/Mediator';
import { CreditApplicationDecorator } from './CreditApplicationDecorator';

export class CreditScoreCheckDecorator extends CreditApplicationDecorator {
  constructor(application: CreditApplication) {
    super(application);
  }

  public submit(): void {
    this.checkCreditScore();
    if (this.isCreditScoreApproved()) {
      super.submit();
    } else {
      console.log('Credit score check failed. Application not submitted.');
      this.mediator.notify(this, ApplicationEvents.REJECT);
    }
  }

  private checkCreditScore(): void {
    console.log('Checking credit score...');
  }

  private isCreditScoreApproved(): boolean {
    const creditScore = Math.floor(Math.random() * 300) + 500; // Generate score between 500-800
    console.log(`Credit score: ${creditScore}`);

    const approved = creditScore >= 650; // Example approval threshold
    console.log(`Approval status: ${approved ? 'APPROVED' : 'REJECTED'}`);

    return approved;
  }
}
