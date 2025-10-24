import { ApiResponse } from '../types';

export interface Publication {
    id: string;
    title: string;
    language: boolean;
    author: string;
    price: number;
    discount: number;
    isShipping: boolean;
    publisher: string;
    binding: string;
    deliveryTime: string;
    isbn13: string;
    isbn10: string;
    description: string;
    quantity: string;
    coverImage: string;
    ranking: string;
    itemType: string;
    releaseDate: Date | any;
    fileUrl: string;
    bookPdf: string;
    bookNo: string;
    bookVolume: string;
    inaSongs: string;
    company: string;
    introduction: string;
    commentary: string;
    amazon: string;
    savan: string;
    directBy: string;
    produceBy: string;
    isAvaliable: boolean;
    createdAt: Date | any;
    createdBy: string;
    updatedAt: Date | any;
    updatedBy: string;
    isActive: boolean;
    softDelete: boolean;
    displayOrder: string;
}

export type RGetPublicationList = ApiResponse & {
    data: Publication[];
};

export type RGetPublicationListById = ApiResponse & {
    data: Publication;
};
