// Menu Table
export interface MenuItem {
  _id: string;
  title: string;
}

// category table
export interface Category {
  _id: string;
  name: string;
  description: string;
  menuId: {
    _id: string;
    title: string;
  };
}

// coupon table
export interface Code {
  _id: string;
  discountType: string;
  discountValue: number;
  minOrderAmount: number;
  expiryDate: string;
  code: string;
}


// item table
export interface Item {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  categoryId: {
    _id: string;
    name: string;
  };
}

// order table 
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "out-for-delivery"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed";

export interface OrderItem {
  menuItemId: string;
  FullName: string;
  quantity: number;
  price: number;
  variant?: { size?: string | null };
}

export interface Order {
  cartId: any;
  _id: string;
  orderNumber?: string;
  deliveryAddress?: { FullName?: string; PhoneNumber?: string } | null;
  restaurantId?: string;
  items: OrderItem[];
  subTotal: number;
  taxAmount: number;
  deliveryCharge: number;
  discount: number;
  totalAmount: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentStatus;
  status: OrderStatus;
  orderStatus: string;
  createdAt: string;
}

export interface OrdersResponse {
  orders: Order[];
  total: number;
  totalPages: number;
  currentPage: number;
}

