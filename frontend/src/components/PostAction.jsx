const PostAction = ({ icon, text, onClick, active }) => {
    return (
        <button
            className={`flex items-center gap-2 flex-1 justify-center py-3.5 px-2 rounded-md hover:bg-gray-100 transition-all font-semibold text-sm ${active ? "text-primary" : "text-gray-500 hover:text-gray-700"
                }`}
            onClick={onClick}
        >
            <span className={active ? "scale-110 transition-transform" : ""}>{icon}</span>
            <span className='hidden sm:inline'>{text}</span>
        </button>
    );
};

export default PostAction;
