import { createSlice } from "@reduxjs/toolkit";

const websocketSlice = createSlice({
  name: "websocket",
  initialState: {
    socket: null,
    isConnected: false,
    messages: [],
  },
  reducers: {
    initializeWebSocket(state, action) {
      state.socket = action.payload;
      state.isConnected = true;
    },
    closeWebSocket(state) {
      if (state.socket) {
        state.socket.close();
      }
      state.socket = null;
      state.isConnected = false;
    },
  },
});

export const { initializeWebSocket, closeWebSocket } =
  websocketSlice.actions;
export default websocketSlice.reducer;
