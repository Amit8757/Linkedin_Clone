import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const FriendRequest = ({ request, onAccept, onReject }) => {
    const handleAccept = async () => {
        try {
            await axiosInstance.put(`/connections/accept/${request._id}`);
            toast.success("Connection request accepted");
            onAccept(request._id);
        } catch (error) {
            toast.error("Failed to accept request");
        }
    };

    const handleReject = async () => {
        try {
            await axiosInstance.put(`/connections/reject/${request._id}`);
            toast.success("Connection request rejected");
            onReject(request._id);
        } catch (error) {
            toast.error("Failed to reject request");
        }
    };

    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4 flex items-center justify-between transition-all hover:shadow-md'>
            <div className='flex items-center gap-3'>
                <Link to={`/profile/${request.sender.username}`}>
                    <img
                        src={request.sender.profilePicture || "/avatar.png"}
                        alt={request.sender.name}
                        className='w-16 h-16 rounded-full object-cover'
                    />
                </Link>

                <div>
                    <Link to={`/profile/${request.sender.username}`} className='font-semibold text-lg hover:underline'>
                        {request.sender.name}
                    </Link>
                    <p className='text-gray-600 text-sm'>{request.sender.headline}</p>
                </div>
            </div>

            <div className='flex gap-3'>
                <button
                    onClick={handleAccept}
                    className='bg-primary text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-secondary transition-colors'
                >
                    Accept
                </button>
                <button
                    onClick={handleReject}
                    className='bg-gray-200 text-gray-800 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-300 transition-colors'
                >
                    Reject
                </button>
            </div>
        </div>
    );
};

export default FriendRequest;
