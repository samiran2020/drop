import { ApiResponse } from '../types';

export interface GreatEscapeData {
    id: string;
    escapeTitle: string;
    escapeFile: string;
    escapeImage: string;
    displayOrder: string;
    isActive: boolean;
    createdAt: string;
}

export type RGetEscape = Pick<ApiResponse, 'statusCode' | 'message' | 'count'> & {
    data: GreatEscapeData[];
};

export type ISubmitRequest = {
    escapeId: string;
    escapeTitle: string;
    enquiryName: string;
    enquiryEmail: string;
    enquiryPhone: string;
};
