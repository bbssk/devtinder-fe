import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { createSocketConnection } from '../utils/socket'

const Chat = () => {
    // name must match the route param in App.jsx: /chat/:targetUserId
    const { targetUserId } = useParams()
    const user = useSelector((store) => store.user)
    const connections = useSelector((store) => store.connections)

    // find the person we are chatting with (connections is empty after a page refresh)
    const targetUser = connections?.find((connection) => connection._id === targetUserId)

    // messages live only in this component for now (not saved anywhere)
    const [messages, setMessages] = useState([])
    const [newMessage, setNewMessage] = useState("")

    // runs when the page opens (and again if user / targetUserId change)
    useEffect(() => {
        if (!user) return // wait until the logged in user is loaded

        // connect to the socket server and join the chat room with this connection
        const socket = createSocketConnection()
        socket.emit("joinChat", { userId: user._id, targetUserId })

        // message sent by the other person (the room also sends our own message back, we already show it)
        socket.on("messageReceived", ({ userId, firstName, text }) => {
            if (userId === user._id) return
            setMessages((messages) => [...messages, { id: Date.now(), from: "them", firstName, text }])
        })

        // cleanup: runs when leaving the page, closes the connection
        return () => {
            socket.disconnect()
        }
    }, [user, targetUserId])// this means whenever these two params changes

    const sendMessage = () => {
        if (!newMessage.trim()) return
        setMessages([...messages, { id: Date.now(), from: "me", text: newMessage }])
        // create a socket connection here and send the message to the server
        const socket = createSocketConnection()
        socket.emit("sendMessage", {
            firstName: user.firstName,
            userId: user._id,
            targetUserId,
            text: newMessage,
        })
        setNewMessage("")
    }

    return (
        <div className='w-full max-w-xl mx-auto my-10 border border-base-300 rounded-box flex flex-col h-[70vh]'>
            {/* header: who we are chatting with */}
            <h1 className='p-4 border-b border-base-300 text-xl font-bold'>
                Chat with {targetUser ? targetUser.firstName + " " + targetUser.lastName : "your connection"}
            </h1>

            {/* messages: daisyui chat bubbles, chat-end = right side (me), chat-start = left side */}
            <div className='flex-1 overflow-y-auto p-4'>
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={'chat ' + (message.from === "me" ? 'chat-end' : 'chat-start')}
                    >
                        <div className='chat-header'>
                            {message.from === "me"
                                ? user?.firstName
                                : message.firstName || targetUser?.firstName}
                        </div>
                        <div className='chat-bubble'>{message.text}</div>
                    </div>
                ))}
            </div>

            {/* input + send button */}
            <div className='p-4 border-t border-base-300 flex gap-2'>
                <input
                    type='text'
                    className='input input-bordered flex-1'
                    placeholder='Type a message'
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button className='btn btn-secondary' onClick={sendMessage}>Send</button>
            </div>
        </div>
    )
}

export default Chat
