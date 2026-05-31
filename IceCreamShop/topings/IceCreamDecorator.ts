import { IceCream } from "../interfaces/IceCream";

export abstract class IceCreamDecorator implements IceCream {
  protected iceCream: IceCream;

  constructor(iceCream: IceCream) {
    this.iceCream = iceCream; 
  }

  abstract getDescription(): string;
  abstract getPrice(): number;
}
