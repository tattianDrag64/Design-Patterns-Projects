import { SuperpowerDecorator } from "./SuperpowerDecorator";

export class Speedwriting extends SuperpowerDecorator {
  getDescription(): string {
    return `${this.student.getDescription()} + Бързопис`;
  }

  getScore(): number {
    return this.student.getScore() + 10;
  }
}
