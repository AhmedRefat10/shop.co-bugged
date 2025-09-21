export interface CartItem {
  id: number;
  title: string;
  quantity: number;
  category: string;
  thumbnail: string;
}

export interface CartState {
  items: CartItem[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  promoCode?: string;
  deliveryFee: number;
}
