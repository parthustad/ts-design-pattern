import { request } from "https";
import Employee from "../interfaces/employee.interface.js";

class Trainee implements Employee {
  private nextEmployee: Employee | null = null;

  public setNext(employee: Employee): Employee {
    this.nextEmployee = employee;
    return employee;
  }

  public handle(request: number): void {
    if (request < 100) {
      console.log(`Trainee: I can handle the request: ${request}`);
      return;
    }

    if (this.nextEmployee) {
      this.nextEmployee.handle(request);
    } else {
      console.log(
        `Trainee: Neither I nor anyone else can handle the request: ${request}`,
      );
    }
  }
}

export default Trainee;
