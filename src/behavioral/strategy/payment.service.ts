import { PaymentStrategy } from "./interfaces/payment.strategy.js";

export class PaymentService {
  constructor(private strategy: PaymentStrategy) {}

  checkout(amount: number): string {
    return this.strategy.pay(amount);
  }

  changeStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }
}
