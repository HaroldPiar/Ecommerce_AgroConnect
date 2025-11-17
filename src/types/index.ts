export type UserRole = "buyer" | "farmer" | "transporter" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  location?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  quantity: number;
  unit: string;
  location: string;
  farmerId: string;
  farmerName: string;
  rating: number;
  inStock: boolean;
}

export interface Offer {
  id: string;
  productId: string;
  productName: string;
  buyerId: string;
  buyerName: string;
  farmerId: string;
  quantity: number;
  offerPrice: number;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
  message?: string;
}

export interface Assignment {
  id: string;
  orderId: string;
  transporterId: string;
  pickupLocation: string;
  deliveryLocation: string;
  product: string;
  quantity: number;
  status: "pending" | "accepted" | "rejected" | "in_transit" | "delivered";
  scheduledDate: string;
  payment: number;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  userId: string;
  userName: string;
  type: "purchase" | "sale" | "transport";
  status: "completed" | "pending" | "cancelled";
}

export interface Incident {
  id: string;
  reportedBy: string;
  reportedByName: string;
  type: "fraud" | "quality" | "delivery" | "other";
  description: string;
  status: "open" | "resolved" | "closed";
  createdAt: string;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  farmerId: string;
  farmerName: string;
}
