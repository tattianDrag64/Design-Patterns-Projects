import { SuperpowerDecorator } from "./SuperpowerDecorator";

export class HyperFocus extends SuperpowerDecorator {
  getDescription(): string {
    return `${this.student.getDescription()} + Свръхконцентрация`;
  }

  getScore(): number {
    return this.student.getScore() + 15;
  }
}
