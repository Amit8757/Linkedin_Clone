import { Link } from "react-router-dom";

const UserCard = ({ user, isConnection }) => {
    return (
        <div className='bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col items-center p-4 transition-all hover:shadow-md'>
            <Link to={`/profile/${user.username}`} className='flex flex-col items-center'>
                <img
                    src={user.profilePicture || "/avatar.png"}
                    alt={user.name}
                    className='w-24 h-24 rounded-full object-cover mb-4 border-2 border-gray-100 shadow-sm'
                />
                <h3 className='font-semibold text-lg text-center px-2 line-clamp-1'>{user.name}</h3>
            </Link>
            <p className='text-gray-600 text-sm text-center mb-4 px-2 line-clamp-2 min-h-[40px]'>
                {user.headline}
            </p>
            <p className='text-gray-400 text-xs mb-4'>
                {user.connections?.length} connections
            </p>
            <button className='mt-auto w-full border border-primary text-primary font-semibold py-1.5 rounded-full hover:bg-blue-50 transition-colors'>
                {isConnection ? "Remove Connection" : "Connect"}
            </button>
        </div>
    );
};

export default UserCard;
