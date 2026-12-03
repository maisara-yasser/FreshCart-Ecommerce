

export interface CartRes {
    payload: Payload;
}

export interface Payload {
    status: string;
    numOfCartItems: number;
    cartId: string;
    data: Data;
}

export interface Data {
    _id: string;
    cartOwner: string;
    products: CartItem[];
    createdAt: string;
    updatedAt: string;
    __v: number;
    totalCartPrice: number;
}

export interface CartItem {
    _id: string;
    count: number;
    price: number;
    product: CartProduct;
}

export interface CartProduct {
    _id: string;
    id: string;
    title: string;
    quantity: number;
    imageCover: string;
    ratingsAverage: number;
    category: Category;
    brand: Brand;
    subcategory: Subcategory[];
}

export interface Category {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

export interface Brand {
    _id: string;
    name: string;
    slug: string;
    image: string;
}

export interface Subcategory {
    _id: string;
    name: string;
    slug: string;
    category: string;
}
export type UpdateCartVars = {
    productId: string;
    count: number;
};
