import { PaymentService } from "./payment.service.js";
import { UpiStrategy } from "./strategies/upi.strategy.js";

export function runStrategyDemo() {
  const payment = new PaymentService(new UpiStrategy());

  console.log(payment.checkout(500));
}
