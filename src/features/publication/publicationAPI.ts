import { createApi } from '@reduxjs/toolkit/query/react';
import { createSlice } from '@reduxjs/toolkit';
import { baseQueryWithAuthGuard } from '../utility';
import { RGetPublicationList, RGetPublicationListById } from '@/types/apiTypes/publication';

//publication api calling ---
export const publicationApi = createApi({
    reducerPath: 'publicationApi',
    baseQuery: baseQueryWithAuthGuard,
    tagTypes: ['Publications'],
    endpoints: (builder) => ({
        getOracleList: builder.query<RGetPublicationList, void>({
            query: () => ({
                url: `/book-master/web/oracle/`,
                method: 'GET',
            }),
        }),
        getBookList: builder.query<RGetPublicationList, void>({
            query: () => ({
                url: `/book-master/web/book/`,
                method: 'GET',
            }),
        }),
        getAudioList: builder.query<RGetPublicationList, void>({
            query: () => ({
                url: `/book-master/web/audio/`,
                method: 'GET',
            }),
        }),
        getVideoList: builder.query<RGetPublicationList, void>({
            query: () => ({
                url: `/book-master/web/video/`,
                method: 'GET',
            }),
        }),
        getCDDVDList: builder.query<RGetPublicationList, void>({
            query: () => ({
                url: `/book-master/web/cd-dvd/`,
                method: 'GET',
            }),
        }),
        getPublicationDetail: builder.query<RGetPublicationListById, any>({
            query: (id) => ({
                url: `/book-master/web/${id}`,
                method: 'GET',
            }),
            providesTags: ['Publications'],
        }),
        // getPublicationListHome: builder.query<RGetPublicationList, void>({
        //     query: () => ({
        //         url: `/book-master/web/oracle/home`,
        //         method: 'GET',
        //     }),
        // }),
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
export const publicationSlice = createSlice({
    name: 'publicationSlice',
    initialState,
    reducers: {
        setData: (state, action) => {
            state.data = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(publicationApi.endpoints.getOracleList.matchPending, (state) => {
                state.status = 'Pending';
                state.loading = true;
                state.error = false;
            })
            .addMatcher(publicationApi.endpoints.getOracleList.matchRejected, (state) => {
                state.status = 'Rejected';
                state.loading = false;
                state.error = true;
            })
            .addMatcher(publicationApi.endpoints.getOracleList.matchFulfilled, (state, action) => {
                state.status = 'Fullfilled';
                state.loading = false;
                state.error = false;
                state.data = action.payload.data;
            });
    },
});

export const { setData } = publicationSlice.actions;
export default publicationSlice.reducer;
export const {
    useGetOracleListQuery,
    useGetBookListQuery,
    useGetAudioListQuery,
    useGetVideoListQuery,
    useGetCDDVDListQuery,
    useGetPublicationDetailQuery,
    // useGetOracleListHomeQuery,
} = publicationApi;
