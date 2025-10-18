import React from 'react';

// FIX: Removed self-import of 'Address' which conflicted with the local declaration below.

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  weight: string;
  images: string[];
  category: string;
  onSale: boolean;
  description?: string;
  rating: number;
  ratingCount: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color: string;
  iconColor: string;
}

export interface NavItem {
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export type SignUpStep = 'closed' | 'form' | 'otp' | 'success';

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered';

export interface TrackingEvent {
  status: OrderStatus;
  date: string; // ISO date string
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  total: number;
  items: CartItem[];
  trackingHistory: TrackingEvent[];
  shippingAddress: Address;
  estimatedDelivery: string;
}

export type Page =
  | 'home'
  | 'offers'
  | 'cart'
  | 'orders'
  | 'profile'
  | 'wishlist'
  | 'addresses'
  | 'order_tracking'
  | 'product_detail'
  | 'about'
  | 'return_policy'
  | 'order_confirmation'
  | 'checkout'
  | 'category_products'
  | 'control_panel';

export interface Address {
  id: number;
  type: 'home' | 'work';
  street: string;
  city: string;
  isDefault: boolean;
}