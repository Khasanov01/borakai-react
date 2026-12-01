import { OrderStatus } from "../enums/order.enum";
import { Member } from "./member";
import { Product } from "./product";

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

export interface OrderInquiry{
    page: number;
    limit: number;
    order_status: OrderStatus;
}