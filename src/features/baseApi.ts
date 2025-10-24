/* eslint-disable quotes */
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {apiBaseUrl} from './apiBaseUrl';
import {ApiResponse, IContactUs, RHeaderlist} from '../utils/types';
import {RBuyTicket, IVerifyPayment, BuyTicket} from '../types/buy-ticket';
import {Donation, RDonation} from '../types/donation';

//Base api
export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: fetchBaseQuery({baseUrl: apiBaseUrl}),
  tagTypes: ['ticket', 'donation'],
  endpoints: builder => ({
    buyTicket: builder.mutation<RBuyTicket, BuyTicket>({
      query: body => ({
        url: '/ticket/web/buy-ticket',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['ticket'],
    }),
    verifyPayment: builder.mutation<ApiResponse, IVerifyPayment>({
      query: body => ({
        url: '/ticket/web/verify-payment',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['ticket'],
    }),
    donation: builder.mutation<RDonation, Donation>({
      query: body => ({
        url: '/donation/web/save-donation',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['donation'],
    }),
    verifyDonationPayment: builder.mutation<ApiResponse, IVerifyPayment>({
      query: body => ({
        url: '/donation/web/verify-payment/',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['donation'],
    }),
    postContactUs: builder.mutation<ApiResponse, IContactUs>({
      query: body => ({
        url: '/contact',
        method: 'POST',
        body,
      }),
    }),
    getAllHeaderslist: builder.query<RHeaderlist, void>({
      query: () => {
        return {
          url: `/header-details/web/`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const {
  useBuyTicketMutation,
  useVerifyPaymentMutation,
  useDonationMutation,
  useVerifyDonationPaymentMutation,
  usePostContactUsMutation,
  useGetAllHeaderslistQuery,
  useLazyGetAllHeaderslistQuery,
} = baseApi;
