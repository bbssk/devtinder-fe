
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedRedcuer from "./feedSlice";
import connectionSlice from "./connectionSlice";

const appStore = configureStore({
    reducer: {
        user: userReducer,
        feed: feedRedcuer,
        connections: connectionSlice
    }
})

export default appStore