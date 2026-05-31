import { Student } from "./Student";

export class FitnessManiac extends Student {
  constructor(name: string) {
    super(name, "fitness-maniac");
  }

  getDescription(): string {
    return `${this.name} (фитнес маниак)`;
  }

  getScore(): number {
    return 45;
  }
}
