import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import { Home, User, Bell, Search, Users, Briefcase, MessageSquare, LogOut, ChevronDown, X } from "lucide-react";
import axiosInstance from "../../lib/axios";

const Navbar = () => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [isMeOpen, setIsMeOpen] = useState(false);
    const searchRef = useRef(null);
    const meRef = useRef(null);

    const handleLogout = () => {
        dispatch(logout());
        setIsMeOpen(false);
    };

    // Debounce Search
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchQuery.trim().length > 1) {
                setIsLoading(true);
                try {
                    const res = await axiosInstance.get(`/users/search/${searchQuery}`);
                    setSearchResults(res.data);
                    setShowDropdown(true);
                } catch (error) {
                    console.error("Search failed", error);
                    setSearchResults([]);
                } finally {
                    setIsLoading(false);
                }
            } else {
                setSearchResults([]);
                setShowDropdown(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);

    // Fetch Notifications
    useEffect(() => {
        const fetchNotifications = async () => {
            if (user) {
                try {
                    const res = await axiosInstance.get("/notifications");
                    setNotifications(res.data);
                } catch (error) {
                    console.error("Failed to fetch notifications", error);
                }
            }
        };

        fetchNotifications();
    }, [user]);

    const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
            if (meRef.current && !meRef.current.contains(event.target)) {
                setIsMeOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <nav className='bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200'>
            <div className='max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4'>
                {/* Left Section: Logo & Search */}
                <div className='flex items-center gap-2 flex-grow max-w-md'>
                    <Link to='/'>
                        <div className='bg-primary text-white p-1 rounded-sm'>
                            <span className='font-bold text-xl'>in</span>
                        </div>
                    </Link>
                    <div className='relative flex-1 hidden md:block group' ref={searchRef}>
                        <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                            <Search size={16} className='text-gray-500 group-focus-within:text-gray-900 transition-colors' />
                        </div>
                        <input
                            type='text'
                            className='block w-full pl-10 pr-10 py-1.5 border border-transparent bg-[#edf3f8] text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:border-gray-400 focus:ring-1 focus:ring-gray-400 rounded transition duration-200'
                            placeholder='Search'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => {
                                if (searchResults.length > 0) setShowDropdown(true);
                            }}
                        />
                        {searchQuery && (
                            <button
                                onClick={() => { setSearchQuery(""); setShowDropdown(false); }}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                            >
                                <X size={14} />
                            </button>
                        )}

                        {/* Search Results Dropdown */}
                        {showDropdown && (
                            <div className='absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-96 overflow-y-auto py-2 z-50 animate-in fade-in zoom-in-95 duration-200'>
                                {isLoading ? (
                                    <div className='p-4 text-center text-gray-500 text-sm'>Looking for people...</div>
                                ) : searchResults.length > 0 ? (
                                    <>
                                        <div className='px-4 py-2 text-xs font-semibold text-gray-500 flex justify-between'>
                                            <span>People</span>
                                        </div>
                                        {searchResults.map((user) => (
                                            <div
                                                key={user._id}
                                                className='px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-3 transition-colors'
                                                onClick={() => {
                                                    navigate(`/profile/${user.username}`);
                                                    setShowDropdown(false);
                                                    setSearchQuery("");
                                                }}
                                            >
                                                <img
                                                    src={user.profilePicture || "/avatar.png"}
                                                    alt={user.name}
                                                    className='w-10 h-10 rounded-full object-cover border border-gray-200'
                                                />
                                                <div className='flex-1 overflow-hidden'>
                                                    <h4 className='font-semibold text-sm text-gray-900 truncate'>{user.name}</h4>
                                                    <p className='text-xs text-gray-500 truncate'>{user.headline}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </>
                                ) : (
                                    <div className='p-4 text-center text-gray-500 text-sm'>No results found</div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Section: Navigation */}
                <div className='flex items-center h-full'>
                    {user ? (
                        <div className='flex items-center h-full -mb-1'>
                            <Link to='/' className='flex flex-col items-center justify-center h-full px-3 md:px-5 text-gray-500 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 transition-all'>
                                <Home size={24} />
                                <span className='text-[12px] hidden lg:block mt-1 font-normal'>Home</span>
                            </Link>
                            <Link to='/network' className='flex flex-col items-center justify-center h-full px-3 md:px-5 text-gray-500 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 transition-all'>
                                <Users size={24} />
                                <span className='text-[12px] hidden lg:block mt-1 font-normal'>My Network</span>
                            </Link>
                            <Link to='/jobs' className='flex flex-col items-center justify-center h-full px-3 md:px-5 text-gray-500 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 transition-all'>
                                <Briefcase size={24} />
                                <span className='text-[12px] hidden lg:block mt-1 font-normal'>Jobs</span>
                            </Link>
                            <Link to='/messaging' className='flex flex-col items-center justify-center h-full px-3 md:px-5 text-gray-500 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 transition-all'>
                                <MessageSquare size={24} />
                                <span className='text-[12px] hidden lg:block mt-1 font-normal'>Messaging</span>
                            </Link>
                            <Link to='/notifications' className='flex flex-col items-center justify-center h-full px-3 md:px-5 text-gray-500 hover:text-gray-900 border-b-2 border-transparent hover:border-gray-900 transition-all relative'>
                                <Bell size={24} />
                                <span className='text-[12px] hidden lg:block mt-1 font-normal'>Notifications</span>
                                {unreadNotificationsCount > 0 && (
                                    <span className='absolute top-2 right-4 bg-red-600 text-white text-[10px] rounded-full px-1 min-w-[14px] text-center'>
                                        {unreadNotificationsCount}
                                    </span>
                                )}
                            </Link>

                            {/* Me Dropdown */}
                            <div className='relative h-full' ref={meRef}>
                                <button
                                    onClick={() => setIsMeOpen(!isMeOpen)}
                                    className='flex flex-col items-center justify-center h-full px-3 md:px-5 text-gray-500 hover:text-gray-900 group border-l border-gray-100 transition-colors'
                                >
                                    <img src={user.profilePicture || "/avatar.png"} className='w-6 h-6 rounded-full object-cover border border-gray-200' alt='Me' />
                                    <div className='flex items-center gap-1 mt-1'>
                                        <span className='text-[12px] hidden lg:block font-normal'>Me</span>
                                        <ChevronDown size={14} className='hidden lg:block' />
                                    </div>
                                </button>

                                {isMeOpen && (
                                    <div className='absolute top-full right-0 w-72 mt-1 bg-white border border-gray-200 rounded-md shadow-xl z-[100] animate-in slide-in-from-top-2 duration-200'>
                                        {/* User Header */}
                                        <div className='p-3 border-b border-gray-100'>
                                            <div className='flex gap-3 mb-3'>
                                                <img src={user.profilePicture || "/avatar.png"} className='w-14 h-14 rounded-full object-cover border border-gray-100' alt='' />
                                                <div className='overflow-hidden'>
                                                    <h3 className='font-bold text-gray-900 truncate'>{user.name}</h3>
                                                    <p className='text-xs text-gray-500 line-clamp-2 leading-tight'>{user.headline}</p>
                                                </div>
                                            </div>
                                            <Link
                                                to={`/profile/${user.username}`}
                                                className='block w-full text-center text-primary font-semibold py-1 border border-primary rounded-full hover:bg-blue-50 transition-colors text-sm mb-1'
                                                onClick={() => setIsMeOpen(false)}
                                            >
                                                View profile
                                            </Link>
                                        </div>

                                        {/* Account Section */}
                                        <div className='py-2 border-b border-gray-100'>
                                            <h4 className='px-3 py-1 text-sm font-bold text-gray-900'>Account</h4>
                                            <button className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline flex items-center gap-2 group'>
                                                <div className='w-4 h-4 bg-orange-400 rounded-sm group-hover:bg-orange-500 transition-colors'></div>
                                                Premium features
                                            </button>
                                            <button className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline'>Settings & Privacy</button>
                                            <button className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline'>Help</button>
                                            <button className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline'>Language</button>
                                        </div>

                                        {/* Manage Section */}
                                        <div className='py-2 border-b border-gray-100'>
                                            <h4 className='px-3 py-1 text-sm font-bold text-gray-900'>Manage</h4>
                                            <button className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline'>Posts & Activity</button>
                                            <button className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline'>Company: Apex Byte</button>
                                            <button className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline'>Job Posting Account</button>
                                        </div>

                                        {/* Logout Section */}
                                        <div className='py-2'>
                                            <button
                                                onClick={handleLogout}
                                                className='w-full text-left px-3 py-1 text-sm text-gray-500 hover:underline'
                                            >
                                                Sign out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className='flex items-center gap-4'>
                            <Link to='/login' className='text-gray-500 font-semibold hover:text-gray-800 transition'>
                                Sign In
                            </Link>
                            <Link to='/signup' className='text-primary border border-primary font-semibold px-4 py-1.5 rounded-full hover:bg-blue-50 transition'>
                                Join now
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
