import { createApi } from '@reduxjs/toolkit/query/react';
import { createSlice } from '@reduxjs/toolkit';
import { baseQueryWithAuthGuard } from '../utility';
import { RGetBannerList } from '@/types/apiTypes/banner';

//banner api calling ---
export const bannerApi = createApi({
    reducerPath: 'bannerApi',
    baseQuery: baseQueryWithAuthGuard,
    tagTypes: ['Banners'],
    endpoints: (builder) => ({
        getBannerList: builder.query<RGetBannerList, void>({
            query: () => ({
                url: `/banner/web/`,
                method: 'GET',
            }),
        }),
    }),
});

interface InitialState {
    status?: String | null;
    loading?: Boolean;
    error?: Boolean;
    data?: any;
}
const initialState: InitialState = {
    status: null,
    loading: false,
    error: false,
    data: null,
};
export const bannerSlice = createSlice({
    name: 'bannerSlice',
    initialState,
    reducers: {
        setData: (state, action) => {
            state.data = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(bannerApi.endpoints.getBannerList.matchPending, (state) => {
                state.status = 'Pending';
                state.loading = true;
                state.error = false;
            })
            .addMatcher(bannerApi.endpoints.getBannerList.matchRejected, (state) => {
                state.status = 'Rejected';
                state.loading = false;
                state.error = true;
            })
            .addMatcher(bannerApi.endpoints.getBannerList.matchFulfilled, (state, action) => {
                state.status = 'Fullfilled';
                state.loading = false;
                state.error = false;
                state.data = action.payload.data;
            });
    },
});

export const { setData } = bannerSlice.actions;
export default bannerSlice.reducer;
export const { useGetBannerListQuery } = bannerApi;
