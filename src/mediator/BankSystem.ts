import { ApplicationEvents, Mediator } from './Mediator';
import { Component } from './Component';

export class BankSystem implements Mediator {
  public notify(sender: Component, event: ApplicationEvents): void {
    console.log(
      `Bank system received event "${event}" from ${sender.constructor.name}`,
    );

    switch (event) {
      case ApplicationEvents.SUBMIT:
        console.log(
          'Bank system: Application is being processed for approval.',
        );
        // Here, a real system would interact with other departments
        break;
      case ApplicationEvents.REJECT:
        console.log(
          'Bank system: Application has been rejected. Notifying client.',
        );
        // Here, a real system would send rejection notifications
        break;
      default:
        console.log('Bank system: Unhandled event.');
    }
  }
}
