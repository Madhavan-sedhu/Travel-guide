import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    users: [
  { id: "1", name: "Asha", role: "Frontend developer", experience: 3 },
  { id: "2", name: "Ravi", role: "Backend developer", experience: 5 },
  { id: "3", name: "Meena", role: "Designer", experience: 4 },
]
};

const userDetails = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.users = action.payload;
    },
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
    updateUser: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.users.findIndex((user) => user.id === id);
      if (index !== -1) {
        state.users[index] = { ...state.users[index], ...updates };
      }
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
    },
  },
});

export const { setUsers, addUser, updateUser, deleteUser } =
  userDetails.actions;
export default userDetails.reducer;