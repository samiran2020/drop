import { ApiResponse } from '../types';

export type CartData = {
    id: string;
    userId: string;
    productId: string;
    quantity: number;
    isShipping: boolean;
    createdAt: string;
    books_master: {
        id: string;
        title: string;
        quantity: string;
        coverImage: string;
        language: boolean;
        price: number;
    };
};

export type IAddTOCart = {
    productId: string;
    quantity: number;
};

export type RAllCartItem = Pick<ApiResponse, 'statusCode' | 'message' | 'count'> & {
    data: CartData[];
};
export type RCartItem = Pick<ApiResponse, 'statusCode' | 'message' | 'count'> & {
    data: CartData;
};

// export type ICouponCheck = {
//     couponCode: string;
//     orderAmount: number;
// };

// export type CouponListData = {
//     couponCode: string;
//     description: string;
//     id: string;
//     name: string;
//     policy: string;
//     couponValidity: number;
//     expiredDate: string;
//     minOrderAmount: number;
//     offerPercentage: number;
// };

// export type RCouponList = Pick<ApiResponse, 'statusCode' | 'message' | 'count'> & {
//     data: CouponListData[];
// };

// export interface CouponData {
//     couponCode: string;
//     couponValidity: number;
//     createdAt: string; // ISO 8601 format
//     createdBy: string;
//     description: string;
//     expiredDate: string; // ISO 8601 format
//     id: string;
//     isActive: boolean;
//     minOrderAmount: number;
//     name: string;
//     offerPercentage: number;
//     policy: string;
//     softDelete: boolean;
//     startDate: string; // ISO 8601 format
//     updatedAt: string; // ISO 8601 format
//     updatedBy: string;
//     useLimit: number;
// }

// // Type for API Response
// export type CouponApiResponse = Pick<ApiResponse, 'statusCode' | 'message' | 'count'> & {
//     data: CouponData;
// };
