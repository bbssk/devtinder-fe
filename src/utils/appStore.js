
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedRedcuer from "./feedSlice";
import connectionReducer from "./connectionSlice";
import requesReducer from "./requestSlice"

const appStore = configureStore({
    reducer: {
        user: userReducer,
        feed: feedRedcuer,
        connections: connectionReducer,
        reqeusts: requesReducer
    }
})

export default appStore