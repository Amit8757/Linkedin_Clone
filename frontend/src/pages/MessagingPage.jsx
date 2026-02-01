import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";
import { useSocket } from "../context/SocketContext";
import { Send, Image as ImageIcon, MoreHorizontal, Search } from "lucide-react";

const MessagingPage = () => {
    const location = useLocation();
    const { user: authUser } = useSelector((state) => state.auth);
    const { socket, onlineUsers } = useSocket();
    const [conversations, setConversations] = useState([]);
    const [selectedConversation, setSelectedConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [loadingConversations, setLoadingConversations] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const messageEndRef = useRef(null);

    useEffect(() => {
        const fetchConversations = async () => {
            try {
                const res = await axiosInstance.get("/messages/conversations");
                setConversations(res.data);

                // Handle incoming recipient from ProfilePage
                const recipient = location.state?.recipient;
                if (recipient) {
                    const existingConv = res.data.find((conv) =>
                        conv.participants.some((p) => p._id === recipient._id)
                    );

                    if (existingConv) {
                        setSelectedConversation(existingConv);
                    } else {
                        // Create a temporary conversation object
                        const tempConv = {
                            _id: "temp-" + Date.now(),
                            participants: [recipient],
                            lastMessage: { text: "", sender: null },
                            isTemporary: true
                        };
                        setConversations(prev => [tempConv, ...prev]);
                        setSelectedConversation(tempConv);
                    }
                }
            } catch (error) {
                toast.error("Failed to fetch conversations");
            } finally {
                setLoadingConversations(false);
            }
        };
        fetchConversations();
    }, [location.state]);

    useEffect(() => {
        const fetchMessages = async () => {
            if (!selectedConversation) return;
            setLoadingMessages(true);
            try {
                const res = await axiosInstance.get(`/messages/${selectedConversation.participants[0]._id}`);
                setMessages(res.data);
            } catch (error) {
                toast.error("Failed to fetch messages");
            } finally {
                setLoadingMessages(false);
            }
        };
        fetchMessages();
    }, [selectedConversation]);

    useEffect(() => {
        if (socket) {
            socket.on("newMessage", (message) => {
                if (selectedConversation && message.conversationId === selectedConversation._id) {
                    setMessages((prev) => [...prev, message]);
                }
                // update conversations list with last message
                setConversations((prev) =>
                    prev.map((conv) => {
                        if (conv._id === message.conversationId) {
                            return { ...conv, lastMessage: { text: message.text, sender: message.sender } };
                        }
                        return conv;
                    })
                );
            });
            return () => socket.off("newMessage");
        }
    }, [socket, selectedConversation]);

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !selectedConversation) return;

        const isTemp = selectedConversation.isTemporary;

        try {
            const res = await axiosInstance.post("/messages", {
                recipientId: selectedConversation.participants[0]._id,
                message: newMessage,
            });

            if (isTemp) {
                // If it was temporary, we need to refresh conversations or update the temp one with real data
                // For simplicity, let's just update the local state with the new message and mark as not temp
                // and fetch conversations again to get the real ID
                const fetchRes = await axiosInstance.get("/messages/conversations");
                setConversations(fetchRes.data);
                const newRealConv = fetchRes.data.find(c => c.participants.some(p => p._id === selectedConversation.participants[0]._id));
                setSelectedConversation(newRealConv);
                setMessages([res.data]);
            } else {
                setMessages((prev) => [...prev, res.data]);
                // update conversation list
                setConversations((prev) =>
                    prev.map((conv) => {
                        if (conv._id === selectedConversation._id) {
                            return { ...conv, lastMessage: { text: res.data.text, sender: authUser._id } };
                        }
                        return conv;
                    })
                );
            }
            setNewMessage("");
        } catch (error) {
            toast.error("Failed to send message");
        }
    };

    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 h-[calc(100vh-120px)] flex overflow-hidden'>
            {/* Conversations List */}
            <div className='w-1/3 border-r border-gray-200 flex flex-col'>
                <div className='p-4 border-b border-gray-200 flex justify-between items-center'>
                    <h2 className='font-bold text-lg'>Messaging</h2>
                    <MoreHorizontal size={20} className='text-gray-600' />
                </div>
                <div className='p-2'>
                    <div className='relative'>
                        <Search className='absolute left-3 top-2.5 text-gray-400' size={18} />
                        <input
                            type='text'
                            placeholder='Search messages'
                            className='w-full bg-[#edf3f8] rounded py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary'
                        />
                    </div>
                </div>
                <div className='flex-1 overflow-y-auto'>
                    {loadingConversations ? (
                        <div className='p-4 text-center text-gray-500'>Loading...</div>
                    ) : conversations.length > 0 ? (
                        conversations.map((conv) => {
                            const otherUser = conv.participants[0];
                            const isOnline = onlineUsers.includes(otherUser._id);
                            return (
                                <div
                                    key={conv._id}
                                    onClick={() => setSelectedConversation(conv)}
                                    className={`p-4 flex items-center space-x-3 cursor-pointer hover:bg-gray-50 transition ${selectedConversation?._id === conv._id ? "bg-blue-50 border-l-4 border-primary" : ""
                                        }`}
                                >
                                    <div className='relative'>
                                        <img src={otherUser.profilePicture || "/avatar.png"} className='w-12 h-12 rounded-full object-cover' />
                                        {isOnline && <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white'></div>}
                                    </div>
                                    <div className='flex-1 min-w-0'>
                                        <div className='flex justify-between items-baseline'>
                                            <h3 className='font-semibold text-sm truncate'>{otherUser.name}</h3>
                                        </div>
                                        <p className='text-xs text-gray-500 truncate'>{conv.lastMessage?.text}</p>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className='p-8 text-center text-gray-500'>No conversations yet.</div>
                    )}
                </div>
            </div>

            {/* Chat Window */}
            <div className='flex-1 flex flex-col bg-[#f4f2ee] bg-opacity-30'>
                {selectedConversation ? (
                    <>
                        <div className='bg-white p-4 border-b border-gray-200 flex items-center justify-between'>
                            <div className='flex items-center space-x-3'>
                                <img src={selectedConversation.participants[0].profilePicture || "/avatar.png"} className='w-8 h-8 rounded-full' />
                                <div>
                                    <h3 className='font-semibold text-sm'>{selectedConversation.participants[0].name}</h3>
                                    <p className='text-[10px] text-gray-500'>{selectedConversation.participants[0].headline}</p>
                                </div>
                            </div>
                        </div>

                        <div className='flex-1 overflow-y-auto p-4 space-y-4'>
                            {loadingMessages ? (
                                <div className='text-center text-gray-500'>Loading...</div>
                            ) : (
                                messages.map((msg) => (
                                    <div key={msg._id} className={`flex ${msg.sender === authUser._id ? "justify-end" : "justify-start"}`}>
                                        <div
                                            className={`max-w-[70%] p-3 rounded-lg text-sm ${msg.sender === authUser._id ? "bg-primary text-white rounded-br-none" : "bg-white border border-gray-200 rounded-bl-none"
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>
                                ))
                            )}
                            <div ref={messageEndRef} />
                        </div>

                        <div className='bg-white p-4 border-t border-gray-200'>
                            <form onSubmit={handleSendMessage} className='flex items-center space-x-2'>
                                <div className='flex-1 relative'>
                                    <textarea
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        placeholder='Write a message...'
                                        className='w-full bg-[#f4f2ee] rounded-lg p-3 pr-10 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none'
                                        rows={1}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSendMessage(e);
                                            }
                                        }}
                                    />
                                </div>
                                <button type='submit' className='p-2 text-primary hover:bg-blue-50 rounded-full transition'>
                                    <Send size={20} />
                                </button>
                            </form>
                            <div className='mt-2 flex space-x-4 text-gray-400'>
                                <ImageIcon size={20} className='hover:text-primary cursor-pointer' />
                                <button className='ml-auto bg-primary text-white px-4 py-1 rounded-full text-sm font-bold'>Send</button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className='flex-1 flex flex-col items-center justify-center p-8 text-center'>
                        <div className='w-64 h-64 bg-gray-100 rounded-full flex items-center justify-center mb-6'>
                            <MessageSquare size={128} className='text-gray-300' />
                        </div>
                        <h2 className='text-2xl font-bold text-gray-800'>Focus on your messaging</h2>
                        <p className='text-gray-500 mt-2'>Select a conversation to start chatting with your network.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

import { MessageSquare } from "lucide-react";

export default MessagingPage;
