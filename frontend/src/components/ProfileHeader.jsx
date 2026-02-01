import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, MapPin, ExternalLink, ShieldCheck, Plus, UserPlus, UserCheck, X, Ban, Mail, MoreHorizontal, Clock } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const ProfileHeader = ({ userData, isOwnProfile, onSave }) => {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [editedData, setEditedData] = useState({
        name: userData.name,
        headline: userData.headline,
        location: userData.location,
    });
    const [connectionStatus, setConnectionStatus] = useState(null);
    const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

    useEffect(() => {
        const fetchConnectionStatus = async () => {
            if (isOwnProfile || !userData._id) return;
            try {
                const res = await axiosInstance.get(`/connections/status/${userData._id}`);
                setConnectionStatus(res.data);
            } catch (error) {
                console.error("Error fetching connection status:", error);
            }
        };

        fetchConnectionStatus();
    }, [userData._id, isOwnProfile]);

    const handleImageChange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = async () => {
                const base64Image = reader.result;
                try {
                    const res = await axiosInstance.put("/users/profile", { [event.target.name]: base64Image });
                    onSave(res.data);
                    toast.success("Image updated successfully");
                } catch (error) {
                    toast.error("Failed to upload image");
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        try {
            const res = await axiosInstance.put("/users/profile", editedData);
            onSave(res.data);
            setIsEditing(false);
            toast.success("Profile updated successfully");
        } catch (error) {
            toast.error("Failed to update profile");
        }
    };

    const handleConnect = async () => {
        try {
            await axiosInstance.post(`/connections/request/${userData._id}`);
            setConnectionStatus({ status: "pending" });
            toast.success("Connection request sent");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send request");
        }
    };

    const handleAcceptRequest = async (requestId) => {
        try {
            await axiosInstance.put(`/connections/accept/${requestId}`);
            setConnectionStatus({ status: "connected" });
            toast.success("Connection accepted");
        } catch (error) {
            toast.error("Failed to accept request");
        }
    };

    const handleRejectRequest = async (requestId) => {
        try {
            await axiosInstance.put(`/connections/reject/${requestId}`);
            setConnectionStatus({ status: "not_connected" });
            toast.success("Connection request rejected");
        } catch (error) {
            toast.error("Failed to reject request");
        }
    };

    const handleRemoveConnection = async () => {
        if (!window.confirm("Are you sure you want to remove this connection?")) return;
        try {
            await axiosInstance.delete(`/connections/${userData._id}`);
            setConnectionStatus({ status: "not_connected" });
            toast.success("Connection removed");
        } catch (error) {
            toast.error("Failed to remove connection");
        }
    };

    const handleBlockUser = async () => {
        if (!window.confirm(`Are you sure you want to block ${userData.name}?`)) return;
        try {
            await axiosInstance.post(`/users/block/${userData._id}`);
            toast.success("User blocked");
            // Optionally redirect or update state to show they are blocked
            setConnectionStatus({ status: "blocked" });
        } catch (error) {
            toast.error("Failed to block user");
        }
    };

    const renderConnectionButton = () => {
        if (isOwnProfile) return null;
        if (!connectionStatus) return null;

        switch (connectionStatus.status) {
            case "connected":
                return (
                    <div className='flex gap-2'>
                        <button
                            onClick={() => navigate("/messaging", { state: { recipient: userData } })}
                            className='bg-primary text-white px-5 py-1.5 rounded-full text-[15px] font-bold hover:bg-secondary transition flex items-center gap-1'
                        >
                            <Mail size={18} />
                            Message
                        </button>
                        <button
                            onClick={handleRemoveConnection}
                            className='border border-gray-500 text-gray-500 px-5 py-1.5 rounded-full text-[15px] font-bold hover:bg-gray-50 transition'
                        >
                            Remove
                        </button>
                    </div>
                );
            case "pending":
                return (
                    <button className='bg-gray-300 text-gray-600 px-6 py-1.5 rounded-full text-base font-bold cursor-not-allowed flex items-center gap-1'>
                        <Clock size={20} />
                        Pending
                    </button>
                );
            case "received":
                return (
                    <div className='flex gap-2'>
                        <button
                            onClick={() => handleAcceptRequest(connectionStatus.requestId)}
                            className='bg-primary text-white px-6 py-1.5 rounded-full text-base font-bold hover:bg-secondary transition'
                        >
                            Accept
                        </button>
                        <button
                            onClick={() => handleRejectRequest(connectionStatus.requestId)}
                            className='border border-gray-500 text-gray-500 px-6 py-1.5 rounded-full text-base font-bold hover:bg-gray-50 transition'
                        >
                            Reject
                        </button>
                    </div>
                );
            case "blocked":
                return (
                    <button className='bg-red-100 text-red-600 px-6 py-1.5 rounded-full text-base font-bold flex items-center gap-1 cursor-default'>
                        <Ban size={20} />
                        Blocked
                    </button>
                );
            default:
                return (
                    <button
                        onClick={handleConnect}
                        className='bg-primary text-white px-6 py-1.5 rounded-full text-base font-bold hover:bg-secondary transition flex items-center gap-1'
                    >
                        <Plus size={20} />
                        Connect
                    </button>
                );
        }
    };

    return (
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 relative overflow-hidden mb-3'>
            {/* Banner Image */}
            <div
                className='h-48 w-full bg-cover bg-center relative group'
                style={{
                    backgroundImage: `url('${userData.bannerImg || "/banner-placeholder.png"}')`,
                }}
            >
                {isOwnProfile && (
                    <label className='absolute top-4 right-4 p-2 bg-white rounded-full shadow-md cursor-pointer hover:bg-gray-100 transition duration-200 opacity-0 group-hover:opacity-100'>
                        <Camera size={20} className='text-primary' />
                        <input type='file' name='bannerImg' className='hidden' onChange={handleImageChange} accept='image/*' />
                    </label>
                )}
            </div>

            {/* Profile Content */}
            <div className='px-6 pb-6'>
                <div className='relative flex flex-col md:flex-row md:justify-between items-start'>
                    {/* Avatar Section */}
                    <div className='relative -mt-[92px] mb-4 z-10'>
                        <div className='relative group'>
                            <img
                                className='h-40 w-40 rounded-full border-[4px] border-white object-cover shadow-sm bg-white'
                                src={userData.profilePicture || "/avatar.png"}
                                alt={userData.name}
                            />
                            {/* Simulated #OPENTOWORK ring */}
                            <div className='absolute inset-0 rounded-full border-[6px] border-[#01754f] border-t-transparent border-r-transparent -rotate-45 pointer-events-none'></div>

                            {isOwnProfile && (
                                <label className='absolute bottom-3 right-3 p-2 bg-white rounded-full shadow-md cursor-pointer hover:bg-gray-100 transition duration-200 border border-gray-100'>
                                    <Camera size={18} className='text-primary' />
                                    <input type='file' name='profilePicture' className='hidden' onChange={handleImageChange} accept='image/*' />
                                </label>
                            )}
                        </div>
                    </div>

                    {/* Top Right Info (Experience/Education) - Hidden on Mobile */}
                    {!isEditing && (
                        <div className='hidden md:block mt-4 space-y-2 max-w-[280px]'>
                            {userData.experience?.length > 0 && (
                                <div className='flex items-start gap-2 group cursor-pointer'>
                                    <div className='w-8 h-8 flex-shrink-0 flex items-center justify-center bg-gray-50 rounded border border-gray-100'>
                                        <ExternalLink size={14} className='text-gray-400' />
                                    </div>
                                    <span className='text-[13px] font-bold text-gray-700 leading-tight group-hover:text-primary group-hover:underline'>
                                        {userData.experience[0].company}
                                    </span>
                                </div>
                            )}
                            {userData.education?.length > 0 && (
                                <div className='flex items-start gap-2 group cursor-pointer'>
                                    <div className='w-8 h-8 flex-shrink-0 flex items-center justify-center bg-gray-50 rounded border border-gray-100'>
                                        <ExternalLink size={14} className='text-gray-400' />
                                    </div>
                                    <span className='text-[13px] font-bold text-gray-700 leading-tight group-hover:text-primary group-hover:underline'>
                                        {userData.education[0].school}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Identity Section */}
                <div className='mt-2'>
                    {isEditing ? (
                        <div className='space-y-4 max-w-lg'>
                            <input
                                type='text'
                                value={editedData.name}
                                onChange={(e) => setEditedData({ ...editedData, name: e.target.value })}
                                className='text-2xl font-bold w-full border border-gray-300 rounded-md px-3 py-1.5 focus:ring-1 focus:ring-primary outline-none'
                                placeholder='Name'
                            />
                            <input
                                type='text'
                                value={editedData.headline}
                                onChange={(e) => setEditedData({ ...editedData, headline: e.target.value })}
                                className='text-gray-600 w-full border border-gray-300 rounded-md px-3 py-1.5 focus:ring-1 focus:ring-primary outline-none'
                                placeholder='Headline'
                            />
                            <input
                                type='text'
                                value={editedData.location}
                                onChange={(e) => setEditedData({ ...editedData, location: e.target.value })}
                                className='text-gray-500 w-full border border-gray-300 rounded-md px-3 py-1.5 focus:ring-1 focus:ring-primary outline-none'
                                placeholder='Location'
                            />
                            <div className='flex items-center gap-3 pt-2'>
                                <button onClick={handleSave} className='bg-primary text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-secondary transition'>
                                    Save Changes
                                </button>
                                <button onClick={() => setIsEditing(false)} className='text-gray-500 hover:text-gray-800 text-sm font-bold'>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div>
                            <div className='flex items-center gap-1.5 flex-wrap'>
                                <h1 className='text-2xl font-bold text-gray-900'>{userData.name}</h1>
                                <div className='flex items-center gap-1'>
                                    <span className='text-sm font-normal text-gray-500'>(He/Him)</span>
                                    <ShieldCheck size={18} className='text-gray-400 hover:text-primary transition-colors cursor-pointer' />
                                </div>
                                <span className='text-gray-400 text-sm font-normal ml-0.5'>• 1st</span>
                            </div>
                            <p className='text-base text-gray-900 mt-0.5'>{userData.headline}</p>
                            <div className='flex items-center gap-1.5 text-[14px] text-gray-500 mt-1 flex-wrap'>
                                <span>{userData.location}</span>
                                <span className='text-gray-300'>•</span>
                                <button className='text-primary font-bold hover:underline'>Contact info</button>
                            </div>
                            <div className='mt-2'>
                                <button className='text-primary text-[14px] font-bold hover:underline'>
                                    {userData.connections?.length || 0} connections
                                </button>
                            </div>

                            {/* Action Buttons */}
                            <div className='mt-4 flex flex-wrap gap-2.5 relative'>
                                {isOwnProfile ? (
                                    <>
                                        <button className='bg-primary text-white px-5 py-1.5 rounded-full text-[15px] font-bold hover:bg-secondary transition'>
                                            Open to
                                        </button>
                                        <button className='border border-primary text-primary px-5 py-1.5 rounded-full text-[15px] font-bold hover:bg-blue-50 transition'>
                                            Add profile section
                                        </button>
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className='border border-gray-500 text-gray-500 px-5 py-1.5 rounded-full text-[15px] font-bold hover:bg-gray-50 transition'
                                        >
                                            Edit Profile
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        {renderConnectionButton()}
                                        <div className='relative'>
                                            <button
                                                onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
                                                className='border border-gray-500 text-gray-500 p-1.5 rounded-full hover:bg-gray-50 transition'
                                            >
                                                <MoreHorizontal size={20} />
                                            </button>
                                            {isMoreMenuOpen && (
                                                <div className='absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-20 py-1'>
                                                    <button
                                                        onClick={handleBlockUser}
                                                        className='w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2'
                                                    >
                                                        <Ban size={16} />
                                                        Block User
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileHeader;
