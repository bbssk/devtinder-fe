import React from 'react'
import { useParams } from 'react-router-dom'

const Chat = () => {
    const {targetUserID}= useParams()
  return (
    <div>Chat</div>
  )
}

export default Chat