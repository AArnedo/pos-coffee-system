import type { ProductCategory } from './categories';

export type Product = {
    id: string;
    group: ProductCategory;
    name: string;
    price: number;
}

export const products: Product[] = [
    {id: "espresso", group:'coffee', name:"Espresso", price: 1.60},
    {id: "cortado", group:'coffee', name:"Cortado", price: 1.80},
    {id: "cappuccino", group:'coffee', name:"Cappuccino", price: 2.80},
    {id: "flat-white", group:'coffee', name:"Flat White", price: 3.20},
    {id: "latte", group:'coffee', name:"Latte", price: 3.00},
    {id: "v60", group:'coffee', name:"Filtro V60", price: 4.00},
    {id: "matcha", group:'tea', name:"Matcha Latte", price: 3.80 },
    {id: "chai", group:'tea', name:"Chai Latte", price: 3.50 },
    {id: "dirty-chai", group:'tea', name:"Dirty Chai", price: 4.00 },
    {id: "h-matcha", group:'tea', name:"Honey Matcha", price: 4.00 },
    {id: "cold-brew",group:'cold', name:"Cold Brew", price: 3.50 },
    {id: "croissant", group:'bakery', name:"Croissant", price: 2.00 },
    {id: "pain-chocolat",group:'bakery', name:"Pain au Chocolat", price: 2.40},
    {id: "cinnamon-roll",group:'bakery', name:"Cinnamon Roll", price: 3.20},
    {id: "tost-aguacate",group:'brunch', name:"Tostada Aguacate", price: 3.50},
    {id: "mini-quiche",group:'brunch', name:"Mini Quiche", price: 3.20}
]