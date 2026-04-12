import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        savedItems: [],
    },
    reducers: {
        toggleSaveItem: (state, action) => {
            const item = action.payload;
            const exists = state.savedItems.find((i) => i.id === item.id);
            if (exists) {
                state.savedItems = state.savedItems.filter((i) => i.id !== item.id);
            } else {
                state.savedItems.push(item);
            }
        },
    },
});

export const { toggleSaveItem } = cartSlice.actions;
export default cartSlice.reducer;