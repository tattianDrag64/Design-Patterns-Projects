import { Student } from "./Student";

export class LuckyOne extends Student {
  constructor(name: string) {
    super(name, "lucky-one");
  }

  getDescription(): string {
    return `${this.name} (калитко)`;
  }

  getScore(): number {
    return 65;
  }
}
