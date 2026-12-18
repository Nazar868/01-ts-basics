interface Product {
  readonly id: number;
  title: string;
  description?: string;
}

const product: Product = {
  id: 1,
  title: "Wireless Mouse",
  description: "A comfortable wireless mouse",
};

console.log(product);
