export interface Product{
    id:number
    name:string
    category: "Laptop" | "Mobile" | "Tablet" | "Accessories",
    price: number,
    stock: number
}
export const Header = ["ID", "Name", "Category", "Price", "Stock"];

export const products: Product[]= [
  { id: 1, name: "MacBook Pro", category: "Laptop", price: 1800, stock: 10 },
  { id: 2, name: "Dell XPS 15", category: "Laptop", price: 1500, stock: 5 },
  { id: 3, name: "iPhone 17", category: "Mobile", price: 1200, stock: 8 },
  { id: 4, name: "Samsung S26", category: "Mobile", price: 1000, stock: 0 },
  { id: 5, name: "iPad Pro", category: "Tablet", price: 900, stock: 4 },
  { id: 6, name: "Galaxy Tab", category: "Tablet", price: 700, stock: 12 },
  { id: 7, name: "Sony Headphones", category: "Accessories", price: 350, stock: 15 },
  { id: 8, name: "Apple Watch", category: "Accessories", price: 500, stock: 3 }
];

export const CATEGORIES = ["All","Laptop" , "Mobile", "Tablet", "Accessories"];

export const SORTINGBY = [
    "Price Low → High",
    "Price High → Low",
    "Stock Low → High",
    "Stock High → Low"
];