import { PaymentStrategy } from "../interfaces/payment.strategy.js";

export class UpiStrategy implements PaymentStrategy {
  pay(amount: number): string {
    return `Paid ₹${amount} using UPI`;
  }
}
