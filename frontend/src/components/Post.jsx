import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ThumbsUp, MessageSquare, Send, Share2, MoreHorizontal, Trash2 } from "lucide-react";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";
import PostAction from "./PostAction";
import { formatDistanceToNow } from "date-fns";

const Post = ({ post, onPostDeleted }) => {
    const { user: authUser } = useSelector((state) => state.auth);
    const [isLiked, setIsLiked] = useState(post.likes.includes(authUser?._id));
    const [likesCount, setLikesCount] = useState(post.likes.length);
    const [showComments, setShowComments] = useState(false);
    const [newComment, setNewComment] = useState("");
    const [comments, setComments] = useState(post.comments || []);
    const [isDeleting, setIsDeleting] = useState(false);

    const isOwner = authUser?._id === post.author._id;

    const handleLikePost = async () => {
        try {
            const res = await axiosInstance.post(`/posts/${post._id}/like`);
            setIsLiked(res.data.likes.includes(authUser?._id));
            setLikesCount(res.data.likes.length);
        } catch (error) {
            toast.error("Error liking post");
        }
    };

    const handleDeletePost = async () => {
        if (!window.confirm("Are you sure you want to delete this post?")) return;
        setIsDeleting(true);
        try {
            await axiosInstance.delete(`/posts/delete/${post._id}`);
            toast.success("Post deleted successfully");
            onPostDeleted(post._id);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete post");
        } finally {
            setIsDeleting(false);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            const res = await axiosInstance.post(`/posts/${post._id}/comment`, { content: newComment });
            setComments(res.data.comments);
            setNewComment("");
            toast.success("Comment added");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to add comment");
        }
    };

    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 mb-4 overflow-hidden'>
            <div className='p-4'>
                <div className='flex justify-between items-start'>
                    <Link to={`/profile/${post.author.username}`} className='flex items-center space-x-2'>
                        <img
                            src={post.author.profilePicture || "/avatar.png"}
                            alt={post.author.name}
                            className='w-12 h-12 rounded-full object-cover'
                        />
                        <div>
                            <h3 className='font-bold text-sm text-gray-900 hover:text-primary hover:underline'>{post.author.name}</h3>
                            <p className='text-xs text-gray-500 truncate max-w-[200px]'>{post.author.headline}</p>
                            <p className='text-[10px] text-gray-400'>
                                {formatDistanceToNow(new Date(post.createdAt))} ago • <span className='inline-block w-1 h-1 bg-gray-400 rounded-full align-middle'></span>
                            </p>
                        </div>
                    </Link>

                    {isOwner && (
                        <button
                            onClick={handleDeletePost}
                            disabled={isDeleting}
                            className='text-gray-500 hover:text-red-500 transition p-1.5 hover:bg-gray-100 rounded-full'
                        >
                            {isDeleting ? <span className='animate-spin'>...</span> : <Trash2 size={18} />}
                        </button>
                    )}
                </div>

                {post.title && <h2 className='mt-2 text-xl font-bold text-gray-900 leading-tight'>{post.title}</h2>}
                <p className='mt-3 text-sm text-gray-800 leading-relaxed whitespace-pre-wrap'>{post.content}</p>

                {post.image && (
                    <div className='mt-3 -mx-4 border-y border-gray-100'>
                        <img src={post.image} alt='Post' className='w-full h-auto object-cover max-h-[500px]' />
                    </div>
                )}

                <div className='mt-3 flex items-center justify-between text-xs text-gray-500 border-b border-gray-100 pb-2'>
                    <div className='flex items-center'>
                        <div className='flex -space-x-1 mr-1.5'>
                            <div className='bg-primary rounded-full p-0.5 border border-white'>
                                <ThumbsUp size={10} className='text-white fill-white' />
                            </div>
                        </div>
                        <span>{likesCount}</span>
                    </div>
                    <div>
                        <button onClick={() => setShowComments(!showComments)} className='hover:text-primary hover:underline transition'>
                            {comments.length} comments
                        </button>
                    </div>
                </div>

                <div className='mt-1 flex justify-between'>
                    <PostAction
                        icon={<ThumbsUp size={20} className={isLiked ? "text-primary fill-primary" : ""} />}
                        text='Like'
                        onClick={handleLikePost}
                        active={isLiked}
                    />
                    <PostAction icon={<MessageSquare size={20} />} text='Comment' onClick={() => setShowComments(!showComments)} />
                    <PostAction icon={<Share2 size={20} />} text='Repost' onClick={() => { }} />
                    <PostAction icon={<Send size={20} />} text='Send' onClick={() => { }} />
                </div>
            </div>

            {showComments && (
                <div className='p-4 bg-gray-50 border-t border-gray-100'>
                    <div className='flex items-start space-x-2 mb-4'>
                        <img src={authUser?.profilePicture || "/avatar.png"} className='w-8 h-8 rounded-full' alt='Me' />
                        <form onSubmit={handleAddComment} className='flex-1 relative'>
                            <input
                                type='text'
                                placeholder='Add a comment...'
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                className='w-full px-4 py-2 text-sm border border-gray-300 rounded-full focus:ring-1 focus:ring-primary focus:outline-none transition-all'
                            />
                            <button
                                type='submit'
                                className='absolute right-2 top-1.5 text-primary font-semibold text-sm hover:bg-blue-50 px-2 py-0.5 rounded'
                            >
                                Post
                            </button>
                        </form>
                    </div>

                    <div className='space-y-4'>
                        {comments.map((comment) => (
                            <div key={comment._id} className='flex space-x-2'>
                                <Link to={`/profile/${comment.user.username}`}>
                                    <img src={comment.user.profilePicture || "/avatar.png"} className='w-8 h-8 rounded-full' alt={comment.user.name} />
                                </Link>
                                <div className='flex-1 bg-white p-3 rounded-lg shadow-sm border border-gray-200'>
                                    <div className='flex justify-between items-start'>
                                        <Link to={`/profile/${comment.user.username}`}>
                                            <h4 className='font-bold text-xs text-gray-900'>{comment.user.name}</h4>
                                            <p className='text-[10px] text-gray-500'>{formatDistanceToNow(new Date(comment.createdAt))} ago</p>
                                        </Link>
                                    </div>
                                    <p className='text-xs text-gray-800 mt-1.5'>{comment.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Post;
