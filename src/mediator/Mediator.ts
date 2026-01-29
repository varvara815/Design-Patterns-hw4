import { Component } from './Component';

export enum ApplicationEvents {
  SUBMIT = 'submit',
  REJECT = 'reject',
}

export interface Mediator {
  notify(sender: Component, event: ApplicationEvents): void;
}
