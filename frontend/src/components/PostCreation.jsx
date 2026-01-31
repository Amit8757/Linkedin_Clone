import { useState } from "react";
import { Image, PlayCircle, Calendar, FileText, X, Loader } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const PostCreation = ({ user, onPostCreated }) => {
    const [content, setContent] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePostCreation = async () => {
        if (!content.trim() && !imagePreview) return;

        setLoading(true);
        try {
            const postData = { content };
            if (imagePreview) postData.image = imagePreview;

            const res = await axiosInstance.post("/posts/create", postData);
            toast.success("Post successfully published");
            setContent("");
            setImagePreview(null);
            onPostCreated(res.data);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create post");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-3'>
            <div className='flex gap-3'>
                <img
                    src={user.profilePicture || "/avatar.png"}
                    alt={user.name}
                    className='w-12 h-12 rounded-full object-cover'
                />
                <div
                    className='flex-1 bg-white hover:bg-gray-100 border border-gray-300 rounded-full px-4 flex items-center cursor-pointer transition'
                    onClick={() => { }} // Could open modal here
                >
                    <span className='text-gray-500 font-semibold text-sm'>Start a post</span>
                </div>
            </div>

            <div className='mt-3 flex justify-between px-2'>
                <label className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors group'>
                    <Image size={24} className='text-[#378fe9]' />
                    <span className='text-sm text-gray-500 font-semibold group-hover:text-gray-700'>Media</span>
                    <input type='file' accept='image/*' className='hidden' onChange={handleImageChange} />
                </label>
                <div className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors group'>
                    <Calendar size={24} className='text-[#c37d16]' />
                    <span className='text-sm text-gray-500 font-semibold group-hover:text-gray-700'>Event</span>
                </div>
                <div className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors group'>
                    <FileText size={24} className='text-[#e06847]' />
                    <span className='text-sm text-gray-500 font-semibold group-hover:text-gray-700'>Write article</span>
                </div>
            </div>

            {(content || imagePreview) && (
                <div className='mt-4 pt-4 border-t border-gray-100 animate-in fade-in duration-300'>
                    <textarea
                        placeholder='What do you want to talk about?'
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className='w-full border-none focus:ring-0 text-gray-800 placeholder-gray-400 min-h-[120px] resize-none text-lg'
                    ></textarea>

                    {imagePreview && (
                        <div className='relative mb-4'>
                            <img src={imagePreview} alt='Preview' className='w-full h-auto rounded-lg shadow-sm border border-gray-100' />
                            <button
                                onClick={() => setImagePreview(null)}
                                className='absolute top-2 right-2 p-1 bg-gray-900 bg-opacity-70 text-white rounded-full hover:bg-opacity-90'
                            >
                                <X size={18} />
                            </button>
                        </div>
                    )}

                    <div className='flex justify-end'>
                        <button
                            disabled={loading || (!content.trim() && !imagePreview)}
                            onClick={handlePostCreation}
                            className='bg-primary text-white font-bold py-1.5 px-6 rounded-full hover:bg-secondary disabled:bg-gray-200 disabled:text-gray-400 transition-all'
                        >
                            {loading ? <Loader className='w-5 h-5 animate-spin mx-auto' /> : "Post"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostCreation;
