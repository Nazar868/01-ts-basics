const usernames: string[] = ["Anna", "Oleh", "Marta"];

const ratings: number[] = [4.5, 3.8, 5];

interface Product {
  id: number;
  title: string;
}

const products: Product[] = [
  { id: 1, title: "Keyboard" },
  { id: 2, title: "Monitor" },
  { id: 3, title: "Headphones" },
];

console.log(usernames, ratings, products);
