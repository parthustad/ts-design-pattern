import { PaymentService } from "./payment.service.js";
import { UpiStrategy } from "./strategies/upi.strategy.js";

describe("PaymentService (Strategy Pattern)", () => {
  let paymentService: PaymentService;

  describe("checkout()", () => {
    it("should pay using UPI", () => {
      paymentService = new PaymentService(new UpiStrategy());

      const result = paymentService.checkout(500);

      expect(result).toBe("Paid ₹500 using UPI");
    });
  });
});
