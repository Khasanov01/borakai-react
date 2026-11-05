import { ProductCollection, ProductSize, ProductStatus, ProductVolume } from "../enums/product.enum";

export interface ProductInquiry{
    order: string;
    page: number;
    limit: number;
    product_collection?: ProductCollection;
    search?: string;
}

export interface Product {
    id: string;
    product_status: ProductStatus;
    product_collection: ProductCollection;
    product_name: string;
    product_price: number;
    product_left_count: number;
    product_size: ProductSize;
    product_volume: ProductVolume;
    product_images: string[];
    product_views: number;
    product_desc?: string;
    created_at: Date;
    updated_at: Date;
}