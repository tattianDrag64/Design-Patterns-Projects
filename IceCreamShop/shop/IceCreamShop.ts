import { IceCream } from "../interfaces/IceCream";
import { Flavor, Topping } from "../types";
import { IceCreamFactory } from "../flavors/IceCreamFactory";
import { ChocolateGlazeDecorator, ChocolateSticksDecorator } from "../topings";

export class IceCreamShop {
  private static instance: IceCreamShop;

  private readonly name = "Семейна сладоледена къща";

  private constructor() {}

  static getInstance(): IceCreamShop {
    if (!IceCreamShop.instance) {
      IceCreamShop.instance = new IceCreamShop(); 
    }
    return IceCreamShop.instance;
  }

  order(flavor: Flavor, ...toppings: Topping[]): IceCream {
    let iceCream: IceCream = IceCreamFactory.create(flavor);

    for (const topping of toppings) {
      if (topping === "glaze") {
        iceCream = new ChocolateGlazeDecorator(iceCream);   
      } else if (topping === "sticks") {
        iceCream = new ChocolateSticksDecorator(iceCream);  
      }
    }
    return iceCream;
  }

  serve(iceCream: IceCream): void {
    console.log("═".repeat(45));
    console.log(`Магазин: ${this.name}`);
    console.log(`Поръчка: ${iceCream.getDescription()}`);
    console.log(`Цена: ${iceCream.getPrice().toFixed(2)} лв.`);
    console.log("═".repeat(45));
  }
}
