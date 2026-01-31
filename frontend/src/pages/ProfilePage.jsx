import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

import ProfileHeader from "../components/ProfileHeader";
import AboutSection from "../components/AboutSection";
import ExperienceSection from "../components/ExperienceSection";
import EducationSection from "../components/EducationSection";
import SkillsSection from "../components/SkillsSection";

const ProfilePage = () => {
    const { username } = useParams();
    const { user: authUser } = useSelector((state) => state.auth);

    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const res = await axiosInstance.get(`/users/${username}`);
                setUserProfile(res.data);
            } catch (error) {
                toast.error(error.response?.data?.message || "Failed to fetch profile");
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, [username]);

    if (loading) return (
        <div className='flex flex-col items-center justify-center py-20 space-y-4'>
            <div className='w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin'></div>
            <p className='text-gray-500 font-semibold'>Loading profile...</p>
        </div>
    );

    if (!userProfile) return (
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center max-w-4xl mx-auto'>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>User not found</h2>
            <p className='text-gray-500'>The profile you're looking for doesn't exist or has been moved.</p>
        </div>
    );

    const isOwnProfile = authUser?.username === userProfile.username;

    return (
        <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6'>
            {/* Main Profile Column */}
            <div className='lg:col-span-9 space-y-3'>
                <ProfileHeader userData={userProfile} isOwnProfile={isOwnProfile} onSave={setUserProfile} />
                <AboutSection userData={userProfile} isOwnProfile={isOwnProfile} onSave={setUserProfile} />
                <ExperienceSection userData={userProfile} isOwnProfile={isOwnProfile} onSave={setUserProfile} />
                <EducationSection userData={userProfile} isOwnProfile={isOwnProfile} onSave={setUserProfile} />
                <SkillsSection userData={userProfile} isOwnProfile={isOwnProfile} onSave={setUserProfile} />
            </div>

            {/* Sidebar Column (Recommendations/Stats) */}
            <div className='lg:col-span-3 hidden lg:block'>
                <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-[72px]'>
                    <h3 className='font-bold text-gray-900 mb-4'>Profile language</h3>
                    <p className='text-sm text-gray-500'>English</p>

                    <hr className='my-4 border-gray-100' />

                    <h3 className='font-bold text-gray-900 mb-2'>Public profile & URL</h3>
                    <p className='text-xs text-gray-500 break-all hover:text-primary cursor-pointer active:scale-[0.98] transition-transform'>
                        www.linkedin.com/in/{userProfile.username}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
