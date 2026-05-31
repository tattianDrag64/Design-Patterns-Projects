import { Student } from "./Student";

export class Prodigy extends Student {
  constructor(name: string) {
    super(name, "prodigy");
  }

  getDescription(): string {
    return `${this.name} (вундеркинд)`;
  }

  getScore(): number {
    return 85;
  }
}
