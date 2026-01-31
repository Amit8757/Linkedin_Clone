import { useState } from "react";
import { Pencil } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const AboutSection = ({ userData, isOwnProfile, onSave }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [about, setAbout] = useState(userData.about || "");

    const handleSave = async () => {
        try {
            const res = await axiosInstance.put("/users/profile", { about });
            onSave(res.data);
            setIsEditing(false);
            toast.success("Profile updated successfully");
        } catch (error) {
            toast.error("Failed to update profile");
        }
    };

    return (
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-3'>
            <div className='flex justify-between items-start mb-2'>
                <h2 className='text-xl font-bold text-gray-900'>About</h2>
                {isOwnProfile && (
                    <button
                        onClick={() => {
                            if (isEditing) handleSave();
                            else setIsEditing(true);
                        }}
                        className='p-2 hover:bg-gray-100 rounded-full transition-colors'
                    >
                        <Pencil size={20} className='text-gray-500' />
                    </button>
                )}
            </div>

            {isEditing ? (
                <div className='space-y-4 animate-in fade-in duration-300'>
                    <textarea
                        value={about}
                        onChange={(e) => setAbout(e.target.value)}
                        className='w-full border border-gray-300 rounded-lg p-4 min-h-[160px] focus:ring-1 focus:ring-primary outline-none text-gray-700 leading-relaxed'
                        placeholder='What are you passionate about? Share your story...'
                    />
                    <div className='flex justify-end gap-3'>
                        <button onClick={() => setIsEditing(false)} className='text-gray-500 font-bold hover:underline'>
                            Cancel
                        </button>
                        <button onClick={handleSave} className='bg-primary text-white px-6 py-1.5 rounded-full text-sm font-bold hover:bg-secondary transition'>
                            Save
                        </button>
                    </div>
                </div>
            ) : (
                <p className='text-gray-700 leading-relaxed text-[15px] whitespace-pre-wrap'>
                    {userData.about || "Your story starts here. Add an 'About' section to tell people more about yourself!"}
                </p>
            )}
        </div>
    );
};

export default AboutSection;
