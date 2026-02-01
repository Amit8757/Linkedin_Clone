import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { ThumbsUp, MessageSquare, UserCheck, Trash2, Bell, ExternalLink } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { formatDistanceToNow } from "date-fns";

const NotificationsPage = () => {
    const { user: authUser } = useSelector((state) => state.auth);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const res = await axiosInstance.get("/notifications");
                setNotifications(res.data);
            } catch (error) {
                toast.error("Failed to fetch notifications");
            } finally {
                setLoading(false);
            }
        };

        fetchNotifications();
    }, []);

    const markAsRead = async (id) => {
        try {
            await axiosInstance.put(`/notifications/${id}/read`);
            setNotifications(
                notifications.map((n) => (n._id === id ? { ...n, read: true } : n))
            );
        } catch (error) {
            console.error("Failed to mark notification as read", error);
        }
    };

    const deleteNotification = async (id) => {
        try {
            await axiosInstance.delete(`/notifications/${id}`);
            setNotifications(notifications.filter((n) => n._id !== id));
            toast.success("Notification deleted");
        } catch (error) {
            toast.error("Failed to delete notification");
        }
    };

    const renderNotificationIcon = (type) => {
        switch (type) {
            case "like":
                return <ThumbsUp className='text-blue-500' size={20} />;
            case "comment":
                return <MessageSquare className='text-green-500' size={20} />;
            case "connectionAccepted":
                return <UserCheck className='text-primary' size={20} />;
            case "connectionRequest":
                return <UserCheck className='text-orange-500' size={20} />;
            default:
                return <Bell size={20} />;
        }
    };

    const renderNotificationContent = (notification) => {
        switch (notification.type) {
            case "like":
                return (
                    <span>
                        <strong>{notification.relatedUser.name}</strong> liked your post
                    </span>
                );
            case "comment":
                return (
                    <span>
                        <strong>{notification.relatedUser.name}</strong> commented on your post
                    </span>
                );
            case "connectionAccepted":
                return (
                    <span>
                        <strong>{notification.relatedUser.name}</strong> accepted your connection request
                    </span>
                );
            case "connectionRequest":
                return (
                    <span>
                        <strong>{notification.relatedUser.name}</strong> sent you a connection request
                    </span>
                );
            default:
                return null;
        }
    };

    const renderRelatedPost = (relatedPost) => {
        if (!relatedPost) return null;

        return (
            <Link
                to={`/post/${relatedPost._id}`}
                className='mt-2 p-2 bg-gray-50 rounded-md border border-gray-100 flex items-center justify-between group'
            >
                <div className='flex items-center gap-2 overflow-hidden'>
                    {relatedPost.image && (
                        <img src={relatedPost.image} alt='Post' className='w-10 h-10 object-cover rounded' />
                    )}
                    <p className='text-xs text-gray-500 truncate'>{relatedPost.content}</p>
                </div>
                <ExternalLink size={14} className='text-gray-400 group-hover:text-primary transition-colors' />
            </Link>
        );
    };

    if (loading) {
        return (
            <div className='flex items-center justify-center min-h-[400px]'>
                <div className='w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin'></div>
            </div>
        );
    }

    return (
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
            <div className='col-span-1 lg:col-span-1'>
                <Sidebar user={authUser} />
            </div>
            <div className='col-span-1 lg:col-span-3'>
                <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6'>
                    <h1 className='text-2xl font-bold mb-6'>Notifications</h1>

                    {notifications.length > 0 ? (
                        <ul className='divide-y divide-gray-100'>
                            {notifications.map((notification) => (
                                <li
                                    key={notification._id}
                                    className={`py-4 transition-colors ${notification.read ? "opacity-70" : "bg-blue-50/30"
                                        }`}
                                >
                                    <div className='flex items-start gap-4'>
                                        <div className='mt-1'>{renderNotificationIcon(notification.type)}</div>
                                        <div className='flex-1'>
                                            <div className='flex items-start gap-3'>
                                                <Link to={`/profile/${notification.relatedUser.username}`}>
                                                    <img
                                                        src={notification.relatedUser.profilePicture || "/avatar.png"}
                                                        alt={notification.relatedUser.name}
                                                        className='w-10 h-10 rounded-full object-cover'
                                                    />
                                                </Link>
                                                <div className='flex-1 overflow-hidden'>
                                                    <p className='text-sm text-gray-800 leading-tight'>
                                                        {renderNotificationContent(notification)}
                                                    </p>
                                                    <p className='text-xs text-gray-500 mt-1'>
                                                        {formatDistanceToNow(new Date(notification.createdAt), {
                                                            addSuffix: true,
                                                        })}
                                                    </p>
                                                    {renderRelatedPost(notification.relatedPost)}
                                                </div>
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-2'>
                                            {!notification.read && (
                                                <button
                                                    onClick={() => markAsRead(notification._id)}
                                                    className='p-1.5 hover:bg-white rounded-full transition-colors text-primary'
                                                    title='Mark as read'
                                                >
                                                    <UserCheck size={16} />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => deleteNotification(notification._id)}
                                                className='p-1.5 hover:bg-red-50 rounded-full transition-colors text-gray-400 hover:text-red-500'
                                                title='Delete notification'
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className='text-center py-12'>
                            <div className='bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4'>
                                <Bell className='text-gray-400' size={32} />
                            </div>
                            <h2 className='text-xl font-bold text-gray-700'>No notifications yet</h2>
                            <p className='text-gray-500 mt-1'>
                                We'll let you know when someone interacts with your profile or posts.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NotificationsPage;
