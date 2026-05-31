import { IceCreamShop } from "./shop/IceCreamShop";


const shop1 = IceCreamShop.getInstance();

const order1 = shop1.order("vanilla", "glaze");
shop1.serve(order1);

const order2 = shop1.order("chocolate", "sticks");
shop1.serve(order2);

const order3 = shop1.order("strawberry", "glaze", "sticks");
shop1.serve(order3);

const order4 = shop1.order("vanilla");
shop1.serve(order4);
