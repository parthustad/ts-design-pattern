import Director from "./handlers/director.js";
import Lead from "./handlers/lead.js";
import Trainee from "./handlers/trainee.js";

export function runChainOfResponsibilityPatternDemo() {
  const trainee = new Trainee();
  const lead = new Lead();
  const director = new Director();

  trainee.setNext(lead).setNext(director);

  const requests = [50, 200, 10000, 50000];

  for (const request of requests) {
    trainee.handle(request);
  }
}
