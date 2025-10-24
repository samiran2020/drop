import { createApi } from '@reduxjs/toolkit/query/react';
import { createSlice } from '@reduxjs/toolkit';
import { baseQuery } from '../utility';
import { GreatEscapeData, ISubmitRequest, RGetEscape } from '@/types/apiTypes/escape';
import { ApiResponse } from '@/types/types';

//Great Escape api calling ---
export const escapeApi = createApi({
    reducerPath: 'escapeApi',
    baseQuery: baseQuery,
    tagTypes: ['Escape'],
    endpoints: (builder) => ({
        getGreatEscapeList: builder.query<RGetEscape, void>({
            query: () => ({
                url: `/great-escape/web/list`,
                method: 'GET',
            }),
            providesTags: ['Escape'],
        }),
        submitRequestForGreatEscape: builder.mutation<ApiResponse, ISubmitRequest>({
            query: () => ({
                url: `/great-escape/submit-request`,
                method: 'POST',
            }),
            invalidatesTags: ['Escape'],
        }),
    }),
});

interface InitialState {
    status?: String | null;
    loading?: Boolean;
    error?: Boolean;
    greatEscapeList?: GreatEscapeData[];
}
const initialState: InitialState = {
    status: null,
    loading: false,
    error: false,
    greatEscapeList: [],
};
export const escapeSlice = createSlice({
    name: 'escapeSlice',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addMatcher(escapeApi.endpoints.getGreatEscapeList.matchPending, (state) => {
                state.status = 'Pending';
                state.loading = true;
                state.error = false;
            })
            .addMatcher(escapeApi.endpoints.getGreatEscapeList.matchRejected, (state) => {
                state.status = 'Rejected';
                state.loading = false;
                state.error = true;
            })
            .addMatcher(escapeApi.endpoints.getGreatEscapeList.matchFulfilled, (state, action) => {
                state.status = 'Fullfilled';
                state.loading = false;
                state.error = false;
                state.greatEscapeList = action.payload.data;
            });
    },
});

export const {} = escapeSlice.actions;
export default escapeSlice.reducer;
export const { useGetGreatEscapeListQuery, useSubmitRequestForGreatEscapeMutation } = escapeApi;
