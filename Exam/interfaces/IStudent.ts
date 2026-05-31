import { StudentType } from "../types";

export interface IStudent {
  getName(): string;
  getType(): StudentType;
  getDescription(): string;
  getScore(): number;
}
