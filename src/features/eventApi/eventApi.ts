import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from '../utility';
import {RGetPastEvent, RGetTendor, RGetUpcomingEvent} from '../../types/event';

//Great Escape api calling ---
export const eventApi = createApi({
  reducerPath: 'eventApi',
  baseQuery: baseQuery,
  tagTypes: ['Event'],
  endpoints: builder => ({
    getPastEventList: builder.query<RGetPastEvent, void>({
      query: () => ({
        url: '/events/web-past/list',
        method: 'GET',
      }),
    }),
    getUpcomingEventList: builder.query<RGetUpcomingEvent, void>({
      query: () => ({
        url: '/events/web-upcoming/list',
        method: 'GET',
      }),
    }),
    getTendorList: builder.query<RGetTendor, void>({
      query: () => ({
        url: '/tenders/web/list',
        method: 'GET',
      }),
    }),
  }),
});

export const {
  useGetPastEventListQuery,
  useGetUpcomingEventListQuery,
  useGetTendorListQuery,
} = eventApi;
