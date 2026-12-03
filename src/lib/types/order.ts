import { OrderStatus } from "../enums/order.enum";
import { Member } from "./member";
import { Product } from "./product";

export interface newOrderInput {
    product_id: string;
    item_price: number;
    item_quantity: number;
}

export interface OrderItem {
    id: string;
    item_quantity: number;
    item_price: number;
    order_id: string;
    product_id: string;
    product: Product;
}

export interface Order {
    id: string;
    order_total: number;
    order_delivery: number;
    order_status: OrderStatus;
    member: Member;
    orderitems: OrderItem[];
    created_at: Date;
    updated_at: Date;
}

export interface UpdateOrderInput {
    order_id: string;
    order_status: OrderStatus;
}

export interface OrderInquiry{
    page: number;
    limit: number;
    order_status: OrderStatus;
}