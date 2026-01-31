import { Link } from "react-router-dom";
import { UserPlus } from "lucide-react";

const RecommendedUser = ({ user }) => {
    // Connection logic will be implemented in Step 5
    const handleConnect = () => {
        // dispatch(sendConnectionRequest(user._id))
    };

    return (
        <div className='flex items-center justify-between mb-4'>
            <Link to={`/profile/${user.username}`} className='flex items-center space-x-2'>
                <img src={user.profilePicture || "/avatar.png"} className='w-12 h-12 rounded-full object-cover' alt={user.name} />
                <div>
                    <h3 className='font-semibold text-sm text-gray-900'>{user.name}</h3>
                    <p className='text-xs text-gray-500 truncate max-w-[150px]'>{user.headline}</p>
                </div>
            </Link>
            <button
                onClick={handleConnect}
                className='p-1 border border-gray-400 rounded-full text-gray-600 hover:bg-gray-100 transition'
            >
                <UserPlus size={20} />
            </button>
        </div>
    );
};

export default RecommendedUser;
