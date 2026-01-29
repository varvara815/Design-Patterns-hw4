import { CreditApplicationFactory, ApplicationType } from "./factory/CreditApplicationFactory";
import { InsuranceDecorator } from "./decorator/InsuranceDecorator";
import { CreditScoreCheckDecorator } from "./decorator/CreditScoreCheckDecorator";
import { BankSystem } from "./mediator/BankSystem";

const bankSystem = new BankSystem();

try {
  const personalLoan = CreditApplicationFactory.createApplication(
    ApplicationType.PersonalLoan,
    bankSystem
  );

  const withCreditCheck = new CreditScoreCheckDecorator(personalLoan);
  const finalApplication = new InsuranceDecorator(withCreditCheck);
  finalApplication.submit();
} catch (error: any) {
  console.error(`Error creating personal loan application: ${error.message}`);
}

console.log("\n---------------------\n");

try {
  const mortgage = CreditApplicationFactory.createApplication(
    ApplicationType.Mortgage,
    bankSystem
  );

  const withCreditCheckForMortgage = new CreditScoreCheckDecorator(mortgage);
  const finalMortgageApplication = new InsuranceDecorator(withCreditCheckForMortgage);
  finalMortgageApplication.submit();
} catch (error: any) {
  console.error(`Error creating mortgage application: ${error.message}`);
}
