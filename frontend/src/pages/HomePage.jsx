import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import PostCreation from "../components/PostCreation";
import Post from "../components/Post";
import RecommendedUser from "../components/RecommendedUser";
import { Users } from "lucide-react";

const HomePage = () => {
    const { user } = useSelector((state) => state.auth);

    const [posts, setPosts] = useState([]);
    const [recommendedUsers, setRecommendedUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [postsRes, usersRes] = await Promise.all([
                    axiosInstance.get("/posts"),
                    axiosInstance.get("/users/suggestions"),
                ]);
                setPosts(postsRes.data);
                setRecommendedUsers(usersRes.data);
            } catch (error) {
                toast.error("Failed to fetch data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handlePostCreated = (newPost) => {
        const populatedPost = {
            ...newPost,
            author: {
                _id: user._id,
                name: user.name,
                username: user.username,
                profilePicture: user.profilePicture,
                headline: user.headline,
            },
        };
        setPosts([populatedPost, ...posts]);
    };

    const handlePostDeleted = (postId) => {
        setPosts(posts.filter((post) => post._id !== postId));
    };

    return (
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
            {/* Left Column (Sidebar) */}
            <div className='hidden lg:block lg:col-span-3'>
                <Sidebar user={user} />
            </div>

            {/* Center Column (Feed) */}
            <div className='col-span-1 lg:col-span-6'>
                <PostCreation user={user} onPostCreated={handlePostCreated} />

                {loading ? (
                    <div className='flex flex-col items-center justify-center py-20 space-y-4'>
                        <div className='w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin'></div>
                        <p className='text-gray-500 font-semibold'>Loading your feed...</p>
                    </div>
                ) : posts.length > 0 ? (
                    <div className='space-y-3'>
                        {posts.map((post) => (
                            <Post key={post._id} post={post} onPostDeleted={handlePostDeleted} />
                        ))}
                    </div>
                ) : (
                    <div className='bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm'>
                        <div className='mb-6 flex justify-center'>
                            <div className='bg-blue-50 p-6 rounded-full'>
                                <Users size={64} className='text-primary' />
                            </div>
                        </div>
                        <h2 className='text-2xl font-bold text-gray-900 mb-3'>No posts to show</h2>
                        <p className='text-gray-600 max-w-sm mx-auto leading-relaxed'>
                            Start by following professional leaders or connecting with people you know to fill your feed.
                        </p>
                    </div>
                )}
            </div>

            {/* Right Column (Recommendations) */}
            <div className='hidden col-span-1 lg:block lg:col-span-3'>
                {recommendedUsers.length > 0 && (
                    <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-[72px]'>
                        <h2 className='font-bold text-gray-900 mb-4 px-1'>Add to your feed</h2>
                        <div className='space-y-4'>
                            {recommendedUsers.map((recUser) => (
                                <RecommendedUser key={recUser._id} user={recUser} />
                            ))}
                        </div>
                        <Link
                            to='/network'
                            className='w-full block text-center text-gray-500 font-bold text-sm hover:bg-gray-100 py-2 rounded-md transition-colors mt-3'
                        >
                            View all recommendations
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HomePage;
