import { CreditApplication } from '../factory/CreditApplication';

export abstract class CreditApplicationDecorator extends CreditApplication {
  protected application: CreditApplication;

  constructor(application: CreditApplication) {
    super(application.mediator);
    this.application = application;
  }

  public submit(): void {
    this.application.submit();
  }
}
