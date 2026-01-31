import { useEffect, useState } from "react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import FriendRequest from "../components/FriendRequest";
import UserCard from "../components/UserCard";
import { useSelector } from "react-redux";
import { UserPlus } from "lucide-react";

const NetworkPage = () => {
    const { user } = useSelector((state) => state.auth);
    const [connectionRequests, setConnectionRequests] = useState([]);
    const [connections, setConnections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [requestsRes, connectionsRes] = await Promise.all([
                    axiosInstance.get("/connections/requests"),
                    axiosInstance.get("/connections"),
                ]);
                setConnectionRequests(requestsRes.data);
                setConnections(connectionsRes.data);
            } catch (error) {
                toast.error("Failed to fetch networking data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleAcceptRequest = (id) => {
        setConnectionRequests(connectionRequests.filter((request) => request._id !== id));
        // Optionally refresh connections list
    };

    const handleRejectRequest = (id) => {
        setConnectionRequests(connectionRequests.filter((request) => request._id !== id));
    };

    return (
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-6'>
            <div className='col-span-1 lg:col-span-1'>
                <Sidebar user={user} />
            </div>

            <div className='col-span-1 lg:col-span-3'>
                <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6'>
                    <h1 className='text-2xl font-bold mb-6'>My Network</h1>

                    {connectionRequests.length > 0 ? (
                        <div className='mb-8'>
                            <h2 className='text-xl font-semibold mb-4 text-gray-800'>Inivitations</h2>
                            <div className='space-y-4'>
                                {connectionRequests.map((request) => (
                                    <FriendRequest
                                        key={request._id}
                                        request={request}
                                        onAccept={handleAcceptRequest}
                                        onReject={handleRejectRequest}
                                    />
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className='bg-gray-50 rounded-lg p-6 text-center mb-8 border border-dashed border-gray-300'>
                            <p className='text-gray-600'>No pending invitations</p>
                        </div>
                    )}

                    <div className='mt-8'>
                        <h2 className='text-xl font-semibold mb-4 text-gray-800'>My Connections</h2>
                        {connections.length > 0 ? (
                            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                                {connections.map((connection) => (
                                    <UserCard key={connection._id} user={connection} isConnection={true} />
                                ))}
                            </div>
                        ) : (
                            <div className='bg-white rounded-lg p-8 text-center border border-gray-200'>
                                <div className='mb-4 flex justify-center'>
                                    <UserPlus size={48} className='text-primary' />
                                </div>
                                <h2 className='text-xl font-bold mb-2'>No connections yet</h2>
                                <p className='text-gray-600'>
                                    Find people you know to start building your network on LinkedIn.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NetworkPage;
