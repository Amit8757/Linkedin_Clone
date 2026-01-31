import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = ({ user }) => {
    return (
        <div className='bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-[72px]'>
            <div
                className='h-14 bg-cover bg-center'
                style={{
                    backgroundImage: `url('${user.bannerImg || "/banner-placeholder.png"}')`,
                }}
            ></div>
            <div className='p-4 pt-0'>
                <div className='relative flex flex-col items-center'>
                    <Link to={`/profile/${user.username}`}>
                        <img
                            src={user.profilePicture || "/avatar.png"}
                            alt={user.name}
                            className='w-[72px] h-[72px] rounded-full -mt-9 border-[2.5px] border-white object-cover shadow-sm'
                        />
                    </Link>
                    <Link to={`/profile/${user.username}`} className='mt-4 hover:underline'>
                        <h2 className='text-base font-semibold text-gray-900 text-center leading-tight'>{user.name}</h2>
                    </Link>
                    <p className='text-xs text-gray-500 text-center mt-1 leading-normal px-2'>{user.headline}</p>
                </div>

                <div className='mt-4 border-t border-gray-100 pt-4 space-y-3'>
                    <div className='flex justify-between items-center group cursor-pointer hover:bg-gray-50 -mx-4 px-4 py-1 transition-colors'>
                        <span className='text-xs text-gray-500 font-semibold'>Profile viewers</span>
                        <span className='text-primary text-xs font-bold'>1,258</span>
                    </div>
                    <div className='flex justify-between items-center group cursor-pointer hover:bg-gray-50 -mx-4 px-4 py-1 transition-colors'>
                        <span className='text-xs text-gray-500 font-semibold'>Post impressions</span>
                        <span className='text-primary text-xs font-bold'>2,173</span>
                    </div>
                </div>
            </div>

            <div className='border-t border-gray-100'>
                <Link
                    to={`/profile/${user.username}`}
                    className='flex items-center gap-2 p-3 hover:bg-gray-100 transition-colors group'
                >
                    <div className='w-4 h-4 bg-gray-400 rounded-sm opacity-60 group-hover:bg-primary transition-colors'></div>
                    <span className='text-xs text-gray-600 font-bold'>My items</span>
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;
