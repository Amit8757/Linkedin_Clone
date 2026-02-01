import { Link } from "react-router-dom";
import { UserPlus, Clock } from "lucide-react";
import { useState } from "react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const RecommendedUser = ({ user }) => {
    const [isRequested, setIsRequested] = useState(false);

    const handleConnect = async () => {
        try {
            await axiosInstance.post(`/connections/request/${user._id}`);
            setIsRequested(true);
            toast.success("Connection request sent");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send connection request");
        }
    };

    return (
        <div className='flex items-center justify-between mb-4 p-1 hover:bg-gray-50 rounded-lg transition-colors group'>
            <Link to={`/profile/${user.username}`} className='flex items-center space-x-2'>
                <img src={user.profilePicture || "/avatar.png"} className='w-12 h-12 rounded-full object-cover' alt={user.name} />
                <div>
                    <h3 className='font-semibold text-sm text-gray-900'>{user.name}</h3>
                    <p className='text-xs text-gray-500 truncate max-w-[150px]'>{user.headline}</p>
                </div>
            </Link>
            {isRequested ? (
                <div className='p-2 bg-gray-100 rounded-full text-gray-400'>
                    <Clock size={20} />
                </div>
            ) : (
                <button
                    onClick={handleConnect}
                    className='p-1.5 border border-primary text-primary rounded-full hover:bg-blue-50 transition-all flex items-center justify-center'
                    title='Connect'
                >
                    <UserPlus size={18} />
                </button>
            )}
        </div>
    );
};

export default RecommendedUser;
