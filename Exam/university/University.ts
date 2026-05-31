import { IStudent } from "../interfaces/IStudent";
import { Student } from "../students/Student";
import { TaskFactory } from "../tasks/TaskFactory";

interface ExamEntry {
  base: Student;
  powered: IStudent;
}

export class University {
  private static instance: University;
  private readonly name = "Пловдивски университет „Паисий Хилендарски“";
  private entries: ExamEntry[] = [];

  private constructor() {}

  static getInstance(): University {
    if (!University.instance) {
      University.instance = new University();
    }
    return University.instance;
  }

  register(student: Student, powered?: IStudent): void {
    this.entries.push({
      base: student,
      powered: powered ?? student,
    });
    console.log(`📋 Регистриран: ${(powered ?? student).getDescription()}`);
  }

  conductExam(): void {
    console.log(`\n${"+".repeat(55)}`);
    console.log(`${this.name}`);
    console.log(`Ден на контролното`);
    console.log(`${"+".repeat(55)}`);

    for (const { base, powered } of this.entries) {
      console.log();
      console.log(base.arrive());
      const task = TaskFactory.create(base.getType());
      console.log(`Задача: ${task.getDescription()}`);
      console.log(`Трудност: ${task.getDifficulty()}`);
      console.log(`Студент: ${powered.getDescription()}`);
      console.log(`Резултат: ${powered.getScore()} т.`);
      console.log(`${"+".repeat(55)}`);
    }

    console.log(`\nКонтролното приключи. Успех на всички!`);
  }

  getName(): string {
    return this.name;
  }
}
