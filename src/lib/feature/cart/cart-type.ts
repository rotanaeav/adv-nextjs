export interface ProductInterface {
  id: string;
  titile: string;
  price: number;
  category: string;
  images: string;
}

export interface CartInterface extends ProductInterface {
  qty: number;
}
