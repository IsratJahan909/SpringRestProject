
export interface Product {
    id? : number;
    name: string;
    description?: string;
    price: number;
    stockQuantity?: number;
    category? : string;
    available?: boolean;
    releaseDate? : string;
    rating? : number;
    imageUrls?: string;
    createdAt?: string;
    updatedAt?: string;
    version?: number;

}