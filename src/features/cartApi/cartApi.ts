import { createApi } from '@reduxjs/toolkit/query/react';
import { createSlice, isRejectedWithValue } from '@reduxjs/toolkit';
import { baseQueryWithAuthGuard } from '../utility';
import { ApiResponse } from '@/types/types';
import { CartData, IAddTOCart, RAllCartItem, RCartItem } from '@/types/apiTypes/cart';

//Cart api calling ---
export const cartApi = createApi({
    reducerPath: 'cartApi',
    baseQuery: baseQueryWithAuthGuard,
    tagTypes: ['Cart'],
    endpoints: (builder) => ({
        addNewCart: builder.mutation<ApiResponse, IAddTOCart>({
            query: (body) => ({
                url: `/cart`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Cart'],
        }),
        increaseCartQuantity: builder.mutation<ApiResponse, string>({
            query: (id) => ({
                url: `/cart/increase/${id}`,
                method: 'PUT',
            }),
            invalidatesTags: ['Cart'],
        }),
        decreaseCartQuantity: builder.mutation<ApiResponse, string>({
            query: (id) => ({
                url: `/cart/decrease/${id}`,
                method: 'PUT',
            }),
            invalidatesTags: ['Cart'],
        }),
        deleteCart: builder.mutation<ApiResponse, string>({
            query: (id) => ({
                url: `/cart/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Cart'],
        }),

        getCartList: builder.query<RAllCartItem, void>({
            query: () => ({
                url: `/cart`,
                method: 'GET',
            }),
            providesTags: ['Cart'],
        }),
        getCartItemById: builder.query<RCartItem, string>({
            query: (id) => ({
                url: `/cart/${id}`,
                method: 'GET',
            }),
            providesTags: ['Cart'],
        }),
    }),
});

interface InitialState {
    status?: String | null;
    loading?: Boolean;
    error?: Boolean;
    allCartList?: CartData[];
}
const initialState: InitialState = {
    status: null,
    loading: false,
    error: false,
    allCartList: [],
};
export const cartSlice = createSlice({
    name: 'cartSlice',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addMatcher(cartApi.endpoints.getCartList.matchPending, (state) => {
                state.status = 'Pending';
                state.loading = true;
                state.error = false;
            })
            .addMatcher(cartApi.endpoints.getCartList.matchRejected, (state, action) => {
                state.status = 'Rejected';
                state.loading = false;
                state.error = true;
                if (isRejectedWithValue(action) && action.payload?.status === 404) {
                    state.allCartList = [];
                }
            })
            .addMatcher(cartApi.endpoints.getCartList.matchFulfilled, (state, action) => {
                state.status = 'Fullfilled';
                state.loading = false;
                state.error = false;
                state.allCartList = action.payload.data;
            });
    },
});

export const {} = cartSlice.actions;
export default cartSlice.reducer;
export const {
    useGetCartItemByIdQuery,
    useGetCartListQuery,

    useAddNewCartMutation,
    useDecreaseCartQuantityMutation,
    useDeleteCartMutation,
    useIncreaseCartQuantityMutation,
} = cartApi;
