export interface porduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string[];
  category: string;
  subCategory: string;
  sizes: string[];
  date: number;
  bestseller: boolean;
}

export interface cartItemType{
  productId: string;
  size: string;
  quantity: number;
}
