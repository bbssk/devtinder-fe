
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedRedcuer from "./feedSlice";
import connectionReducer from "./connectionSlice";

const appStore = configureStore({
    reducer: {
        user: userReducer,
        feed: feedRedcuer,
        connections: connectionReducer
    }
})

export default appStore