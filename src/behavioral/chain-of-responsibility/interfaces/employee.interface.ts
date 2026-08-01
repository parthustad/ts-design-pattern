interface Employee {
  setNext(employee: Employee): Employee;
  handle(request: number): void;
}

export default Employee;
