
import io from "socket.io-client";

export const createSocketConnection=()=>{
    // io("/api") would mean a NAMESPACE called /api, not a url prefix.
    // Connect to the same origin and only change the path: /api/socket.io
    // (vite proxy locally / nginx on the server remove /api and forward to node)
    return io("/", { path: "/api/socket.io" })
}
