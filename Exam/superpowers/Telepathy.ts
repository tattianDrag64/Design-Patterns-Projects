import { SuperpowerDecorator } from "./SuperpowerDecorator";

export class Telepathy extends SuperpowerDecorator {
  getDescription(): string {
    return `${this.student.getDescription()} + Телепатия`;
  }

  getScore(): number {
    return this.student.getScore() + 20;
  }
}
