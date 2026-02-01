import { useState, useEffect } from "react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";
import { Ban, UserCheck } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const BlockedUsersPage = () => {
    const { user: authUser } = useSelector((state) => state.auth);
    const [blockedUsers, setBlockedUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBlockedUsers = async () => {
            try {
                const res = await axiosInstance.get("/users/blocked");
                setBlockedUsers(res.data);
            } catch (error) {
                toast.error("Failed to fetch blocked users");
            } finally {
                setLoading(false);
            }
        };

        fetchBlockedUsers();
    }, []);

    const handleUnblock = async (userId) => {
        try {
            await axiosInstance.post(`/users/unblock/${userId}`);
            setBlockedUsers(blockedUsers.filter((user) => user._id !== userId));
            toast.success("User unblocked");
        } catch (error) {
            toast.error("Failed to unblock user");
        }
    };

    if (loading) return (
        <div className='flex flex-col items-center justify-center py-20'>
            <div className='w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin'></div>
        </div>
    );

    return (
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
            <div className='col-span-1 lg:col-span-1'>
                <Sidebar user={authUser} />
            </div>

            <div className='col-span-1 lg:col-span-3'>
                <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6'>
                    <h1 className='text-2xl font-bold mb-6 flex items-center gap-2'>
                        <Ban className='text-red-500' />
                        Blocked Users
                    </h1>

                    {blockedUsers.length > 0 ? (
                        <div className='space-y-4'>
                            {blockedUsers.map((user) => (
                                <div key={user._id} className='flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition'>
                                    <div className='flex items-center gap-3'>
                                        <Link to={`/profile/${user.username}`}>
                                            <img
                                                src={user.profilePicture || "/avatar.png"}
                                                alt={user.name}
                                                className='w-12 h-12 rounded-full object-cover'
                                            />
                                        </Link>
                                        <div>
                                            <Link to={`/profile/${user.username}`} className='font-semibold hover:underline'>
                                                {user.name}
                                            </Link>
                                            <p className='text-gray-500 text-sm'>{user.headline}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleUnblock(user._id)}
                                        className='text-primary border border-primary px-4 py-1.5 rounded-full text-sm font-bold hover:bg-blue-50 transition'
                                    >
                                        Unblock
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className='text-center py-12'>
                            <div className='bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4'>
                                <UserCheck className='text-gray-400' size={32} />
                            </div>
                            <h2 className='text-xl font-bold text-gray-700'>No blocked users</h2>
                            <p className='text-gray-500'>Users you block will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BlockedUsersPage;
