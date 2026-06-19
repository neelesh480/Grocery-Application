import React, { useState, useEffect, useRef } from 'react'
import SockJS from 'sockjs-client'
import Stomp from 'stompjs'

const ChatWidget = () => {
  const [stompClient, setStompClient] = useState(null)
  const [messages, setMessages] = useState([])
  const [messageInput, setMessageInput] = useState('')
  const [username, setUsername] = useState('Guest') // Default username
  const [isConnected, setIsConnected] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const messagesEndRef = useRef(null)

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'
  const WS_URL = API_BASE_URL.replace('/api', '') + '/ws' // WebSocket endpoint: http://localhost:8080/ws

  useEffect(() => {
    // Try to get username from localStorage if logged in
    const authUser = localStorage.getItem('authUser')
    if (authUser) {
      try {
        const user = JSON.parse(authUser)
        setUsername(user.name || 'User')
      } catch (e) {
        console.error("ChatWidget: Failed to parse authUser from localStorage", e)
      }
    }
    console.log("ChatWidget: Initializing with WS_URL:", WS_URL);
  }, [])

  useEffect(() => {
    console.log("ChatWidget: isChatOpen changed:", isChatOpen, "isConnected:", isConnected);
    if (isChatOpen && !stompClient) {
      console.log("ChatWidget: Chat opened, attempting to connect...");
      connect()
    } else if (!isChatOpen && stompClient && isConnected) {
      console.log("ChatWidget: Chat closed, attempting to disconnect...");
      disconnect()
    }

    return () => {
      if (stompClient && isConnected) {
        console.log("ChatWidget: Component unmounting, disconnecting...");
        disconnect()
      }
    }
  }, [isChatOpen]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const connect = () => {
    console.log("ChatWidget: Attempting to connect to WebSocket at:", WS_URL);
    const socket = new SockJS(WS_URL)
    const client = Stomp.over(socket)
    // Enable STOMP debug logs for detailed tracing
    client.debug = (str) => { console.log("STOMP Debug:", str); };

    client.connect({}, (frame) => {
      console.log("ChatWidget: STOMP Connected:", frame);
      setIsConnected(true)
      setStompClient(client)

      client.subscribe('/topic/public', (payload) => {
        console.log("ChatWidget: Raw payload received:", payload);
        try {
          const message = JSON.parse(payload.body)
          console.log("ChatWidget: Message parsed:", message);
          setMessages((prevMessages) => [...prevMessages, message])
        } catch (e) {
          console.error("ChatWidget: Error parsing message payload:", e, "Payload body:", payload.body);
        }
      }, (error) => {
        console.error("ChatWidget: STOMP Subscribe error:", error);
      })

      // Send join message
      client.send("/app/chat.addUser", {}, JSON.stringify({ sender: username, type: 'JOIN' }))
      console.log("ChatWidget: Sent JOIN message for user:", username);
    }, (error) => {
      console.error("ChatWidget: STOMP Connection error:", error);
      setIsConnected(false)
      setStompClient(null)
      // Attempt to reconnect after a delay
      console.log("ChatWidget: Attempting to reconnect in 5 seconds...");
      setTimeout(connect, 5000)
    })
  }

  const disconnect = () => {
    if (stompClient) {
      console.log("ChatWidget: Sending LEAVE message for user:", username);
      stompClient.send("/app/chat.addUser", {}, JSON.stringify({ sender: username, type: 'LEAVE' }))
      stompClient.disconnect(() => {
        console.log("ChatWidget: STOMP Disconnected.");
        setIsConnected(false)
        setStompClient(null)
        setMessages([])
      })
    }
  }

  const sendMessage = (event) => {
    event.preventDefault()
    console.log("ChatWidget: Attempting to send message. isConnected:", isConnected, "stompClient:", !!stompClient);
    if (stompClient && messageInput.trim()) {
      const chatMessage = {
        sender: username,
        content: messageInput,
        type: 'CHAT',
        timestamp: new Date().toISOString() // Send as ISO string
      }
      stompClient.send("/app/chat.sendMessage", {}, JSON.stringify(chatMessage))
      setMessageInput('')
      console.log("ChatWidget: Message sent:", chatMessage);
    } else {
      console.warn("ChatWidget: Cannot send message. Not connected or message is empty.");
    }
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all z-50"
        title="Live Chat"
      >
        {isChatOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-lg shadow-xl flex flex-col z-50">
          <div className="bg-blue-600 text-white p-3 rounded-t-lg flex items-center justify-between">
            <h3 className="font-semibold">Live Chat</h3>
            <span className={`text-xs ${isConnected ? 'text-green-300' : 'text-red-300'}`}>
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          <div className="flex-1 p-3 overflow-y-auto space-y-2">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.sender === username ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] p-2 rounded-lg ${
                  msg.sender === username ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {msg.type === 'JOIN' && <span className="text-sm text-gray-500 italic">{msg.sender} joined.</span>}
                  {msg.type === 'LEAVE' && <span className="text-sm text-gray-500 italic">{msg.sender} left.</span>}
                  {msg.type === 'CHAT' && (
                    <>
                      <div className="font-semibold text-xs">{msg.sender}</div>
                      <div>{msg.content}</div>
                      <div className="text-right text-xs text-gray-500 mt-1">
                        {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={sendMessage} className="p-3 border-t flex gap-2">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 border border-gray-300 rounded-lg p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
              disabled={!isConnected}
            />
            <button
              type="submit"
              className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              disabled={!isConnected || !messageInput.trim()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  )
}

export default ChatWidget
