import {ApiResponse} from '../utils/types';

export interface Donation {
  donationAmount: number;
  name: string;
  email: string;
  phone: string;
  pan: string;
  aadhaar: string;
  donorMessage: string;
  address: string;
  pincode: string;
  city: string;
}

export type DonationData = {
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

export type RDonation = Pick<ApiResponse, 'statusCode' | 'message'> & {
  data: DonationData;
};

export type IVerifyPayment = {
  paymentId: string;
  orderId: string;
  signature?: string;
};
