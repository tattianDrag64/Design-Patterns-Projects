import { IStudent } from "../interfaces/IStudent";
import { StudentType } from "../types";

export abstract class SuperpowerDecorator implements IStudent {
  protected readonly student: IStudent;

  constructor(student: IStudent) {
    this.student = student;
  }

  getName(): string {
    return this.student.getName();
  }

  getType(): StudentType {
    return this.student.getType();
  }

  abstract getDescription(): string;
  abstract getScore(): number;
}
