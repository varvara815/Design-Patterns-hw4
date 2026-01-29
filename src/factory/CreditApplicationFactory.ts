import { CreditApplication } from './CreditApplication';
import { PersonalLoanApplication } from './PersonalLoanApplication';
import { MortgageApplication } from './MortgageApplication';
import { Mediator } from '../mediator/Mediator';

export enum ApplicationType {
  PersonalLoan = 'personal',
  Mortgage = 'mortgage',
}

export class CreditApplicationFactory {
  public static createApplication(
    type: ApplicationType,
    mediator: Mediator,
  ): CreditApplication {
    switch (type) {
      case ApplicationType.PersonalLoan:
        return new PersonalLoanApplication(mediator);
      case ApplicationType.Mortgage:
        return new MortgageApplication(mediator);
      default:
        throw new Error(`Unsupported application type: ${type}`);
    }
  }
}
