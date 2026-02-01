import { useState, useRef } from "react";
import { Image, X, Loader, Smile, Sparkles, Plus, Clock, ChevronDown } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const PostCreation = ({ user, onPostCreated }) => {
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [isArticle, setIsArticle] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const fileInputRef = useRef(null);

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
        if (!content.trim() && !imagePreview && !title.trim()) return;

        setLoading(true);
        try {
            const postData = { content };
            if (imagePreview) postData.image = imagePreview;
            if (title) postData.title = title;

            const res = await axiosInstance.post("/posts/create", postData);
            toast.success(title ? "Article successfully shared" : "Post successfully published");
            resetForm();
            onPostCreated(res.data);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to create post");
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setContent("");
        setTitle("");
        setImagePreview(null);
        setIsArticle(false);
        setIsModalOpen(false);
    };

    return (
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-3'>
            <div className='flex gap-3'>
                <img
                    src={user.profilePicture || "/avatar.png"}
                    alt={user.name}
                    className='w-12 h-12 rounded-full object-cover'
                />
                <button
                    className='flex-1 bg-white hover:bg-gray-100 border border-gray-300 rounded-full px-4 flex items-center cursor-pointer transition text-gray-500 font-semibold text-sm'
                    onClick={() => setIsModalOpen(true)}
                >
                    Start a post
                </button>
            </div>

            <div className='mt-3 flex justify-between px-2 text-gray-500'>
                <button
                    onClick={() => { setIsModalOpen(true); setIsArticle(false); }}
                    className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors group'
                >
                    <Image size={24} className='text-[#378fe9]' />
                    <span className='text-sm font-semibold group-hover:text-gray-700'>Media</span>
                </button>
                <button className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors group'>
                    <Plus size={24} className='text-[#c37d16]' />
                    <span className='text-sm font-semibold group-hover:text-gray-700'>Event</span>
                </button>
                <button
                    onClick={() => { setIsModalOpen(true); setIsArticle(true); }}
                    className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors group'
                >
                    <Image size={24} className='text-[#e06847]' />
                    <span className='text-sm font-semibold group-hover:text-gray-700'>Write article</span>
                </button>
            </div>

            {/* Modal Overlay */}
            {isModalOpen && (
                <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200'>
                    <div className='bg-white w-full max-w-xl rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]'>
                        {/* Modal Header */}
                        <div className='px-6 py-4 flex items-center justify-between border-b border-gray-100'>
                            <div className='flex items-center gap-3'>
                                <img
                                    src={user.profilePicture || "/avatar.png"}
                                    alt={user.name}
                                    className='w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm'
                                />
                                <div>
                                    <div className='flex items-center gap-1 group cursor-pointer'>
                                        <h3 className='font-bold text-lg text-gray-900'>{user.name}</h3>
                                        <ChevronDown size={18} className='text-gray-500' />
                                    </div>
                                    <p className='text-xs text-gray-500 font-medium'>Post to Anyone</p>
                                </div>
                            </div>
                            <button
                                onClick={resetForm}
                                className='p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-gray-900 shadow-sm hover:shadow-md'
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className='flex-1 overflow-y-auto px-6 py-4 min-h-[250px]'>
                            {isArticle && (
                                <input
                                    type='text'
                                    placeholder='Article Title'
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className='w-full border-none focus:ring-0 text-gray-900 placeholder-gray-400 font-bold text-3xl mb-4 bg-transparent outline-none'
                                />
                            )}
                            <textarea
                                placeholder={isArticle ? "Write your article..." : "Share your thoughts..."}
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                className='w-full border-none focus:ring-0 text-gray-800 placeholder-gray-400 text-xl md:text-2xl resize-none min-h-[150px] bg-transparent outline-none'
                                autoFocus
                            ></textarea>

                            {imagePreview && (
                                <div className='relative mt-4 group'>
                                    <img src={imagePreview} alt='Preview' className='w-full h-auto rounded-xl shadow-md border border-gray-100' />
                                    <button
                                        onClick={() => setImagePreview(null)}
                                        className='absolute top-3 right-3 p-1.5 bg-gray-900/70 text-white rounded-full hover:bg-gray-900 transition-all scale-0 group-hover:scale-100'
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Mid Toolbar */}
                        <div className='px-6 py-2 flex items-center gap-4 text-gray-500'>
                            <button className='p-2 hover:bg-gray-100 rounded-full transition-colors order-none' title='Add emoji'>
                                <Smile size={24} />
                            </button>
                            <button className='flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-400 font-semibold text-sm transition-all'>
                                <Sparkles size={18} />
                                <span>Rewrite with AI</span>
                                <span className='ml-1 text-[10px] text-gray-400'>0/20</span>
                            </button>
                            <button
                                onClick={() => fileInputRef.current.click()}
                                className='p-2 hover:bg-gray-100 rounded-full transition-colors'
                                title='Add image'
                            >
                                <Image size={24} />
                                <input type='file' accept='image/*' className='hidden' ref={fileInputRef} onChange={handleImageChange} />
                            </button>
                            <button className='p-2 hover:bg-gray-100 rounded-full transition-colors' title='Add more'>
                                <Plus size={24} />
                            </button>
                        </div>

                        {/* Modal Footer */}
                        <div className='px-6 py-4 flex items-center justify-between border-t border-gray-100 mt-2'>
                            <div className='flex items-center gap-1 p-2 hover:bg-gray-100 rounded-full cursor-pointer transition-colors text-gray-500 shadow-sm active:shadow-inner'>
                                <Clock size={20} />
                            </div>
                            <div className='flex gap-2 items-center'>
                                <button
                                    disabled={loading || (!content.trim() && !imagePreview && !title.trim())}
                                    onClick={handlePostCreation}
                                    className='bg-primary text-white font-bold py-2 px-8 rounded-full hover:bg-secondary disabled:bg-gray-200 disabled:text-gray-400 transition-all font-inter shadow-md hover:shadow-lg disabled:shadow-none min-w-[100px] flex items-center justify-center'
                                >
                                    {loading ? <Loader className='w-5 h-5 animate-spin' /> : "Post"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostCreation;
