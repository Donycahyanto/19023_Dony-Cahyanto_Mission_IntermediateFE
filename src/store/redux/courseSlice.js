import { createSlice } from '@reduxjs/toolkit';

const courseSlice = createSlice({
    name: 'courses',
    initialState: {
        list: [],
    },
    reducers: {
        setCourses: (state, action) => {
            state.list = action.payload;
        },
        addCourse: (state, action) => {
            state.list.push(action.payload);
        },
        updateCourse: (state, action) => {
            const index = state.list.findIndex((item) => item.id === action.payload.id);
            if (index !== -1) {
                state.list[index] = action.payload;
            }
        },
        deleteCourse: (state, action) => {
            state.list = state.list.filter((item) => item.id !== action.payload);
        },
    },
});

export const { setCourses, addCourse, updateCourse, deleteCourse } = courseSlice.actions;
export default courseSlice.reducer;