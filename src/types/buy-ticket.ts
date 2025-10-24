import {ApiResponse} from '../utils/types';

export type ITicket = {
  id: string;
  price: number;
  age: string;
  createdAt?: Date | any;
  createdBy?: string;
  updatedAt?: Date | any;
  updatedBy?: string;
  isActive?: boolean;
  softDelete?: boolean;
  ip?: string;
};

export interface BuyTicket {
  name: string;
  phone: string;
  email: string;
  ticketdate?: Date | any;
  adult: number;
  child: number;
}

export type BuyTicketData = {
  value: {
    amount: number;
    amount_due: number;
    amount_paid: number;
    attempts: number;
    created_at: number;
    currency: string;
    entity: string;
    id: string;
    notes: any[];
    offer_id: string | null;
    receipt: string;
    status: string;
  };
  key: string;
  razorpayId: string;
  razorpayKey: string;
};

export type RTicket = Pick<ApiResponse, 'statusCode' | 'message'> & {
  data: ITicket[];
};
export type RBuyTicket = Pick<ApiResponse, 'statusCode' | 'message'> & {
  data: BuyTicketData;
};

export type IVerifyPayment = {
  paymentId: string;
  orderId: string;
  signature?: string;
};
