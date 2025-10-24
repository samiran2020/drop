import { createApi } from '@reduxjs/toolkit/query/react';
import { createSlice } from '@reduxjs/toolkit';
import { baseQueryWithAuthGuard } from '../utility';
import { IEditUser, RGetUser } from '@/types/apiTypes/user';

//profile api calling ---
export const profileApi = createApi({
    reducerPath: 'profileApi',
    baseQuery: baseQueryWithAuthGuard,
    tagTypes: ['Customer'],
    endpoints: (builder) => ({
        getProfile: builder.query<RGetUser, void>({
            query: () => ({
                url: `/user/myprofile`,
                method: 'GET',
            }),
            providesTags: ['Customer'],
        }),
        updateProfile: builder.mutation<RGetUser, IEditUser>({
            query: (body) => ({
                url: `/user/myprofile`,
                method: 'PUT',
                body,
            }),
            invalidatesTags: ['Customer'],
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
export const profileSlice = createSlice({
    name: 'profileSlice',
    initialState,
    reducers: {
        setData: (state, action) => {
            state.data = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(profileApi.endpoints.getProfile.matchPending, (state) => {
                state.status = 'Pending';
                state.loading = true;
                state.error = false;
            })
            .addMatcher(profileApi.endpoints.getProfile.matchRejected, (state) => {
                state.status = 'Rejected';
                state.loading = false;
                state.error = true;
            })
            .addMatcher(profileApi.endpoints.getProfile.matchFulfilled, (state, action) => {
                state.status = 'Fullfilled';
                state.loading = false;
                state.error = false;
                state.data = action.payload.data;
            });
    },
});

export const { setData } = profileSlice.actions;
export default profileSlice.reducer;
export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;
