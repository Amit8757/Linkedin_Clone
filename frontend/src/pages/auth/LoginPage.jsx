import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../store/authSlice";
import { Loader } from "lucide-react";

const LoginPage = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const { loading } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleLogin = (e) => {
        e.preventDefault();
        dispatch(login({ username, password }));
    };

    return (
        <div className='min-h-screen bg-white'>
            {/* Navbar */}
            <nav className='px-4 py-3 md:px-12 flex items-center justify-between max-w-7xl mx-auto'>
                <Link to='/'>
                    <div className='flex items-center gap-1'>
                        <span className='text-primary font-bold text-2xl tracking-tighter flex items-center'>
                            Linked<span className='bg-primary text-white px-1 rounded-sm ml-0.5 mt-0.5 text-xl'>in</span>
                        </span>
                    </div>
                </Link>
                <div className='flex items-center gap-4 sm:gap-8'>
                    <Link to='/signup' className='text-gray-500 font-semibold hover:bg-gray-100 px-4 py-2 rounded-full transition text-sm sm:text-base'>
                        Join now
                    </Link>
                    <Link to='/login' className='text-primary border border-primary font-semibold px-6 py-2 rounded-full hover:bg-blue-50 transition text-sm sm:text-base'>
                        Sign in
                    </Link>
                </div>
            </nav>

            {/* Main Content */}
            <main className='max-w-7xl mx-auto px-4 py-10 md:py-16 md:px-12 grid grid-cols-1 lg:grid-cols-2 items-center gap-10'>
                <div className='space-y-6'>
                    <h1 className='text-3xl md:text-5xl font-light text-[#8f5849] leading-tight'>
                        Welcome to your professional community
                    </h1>

                    <form className='max-w-md space-y-4' onSubmit={handleLogin}>
                        <div>
                            <label className='block text-xs font-semibold text-gray-500 mb-1 ml-1'>Username</label>
                            <input
                                type='text'
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className='w-full border border-gray-400 rounded-md px-4 py-3 text-lg focus:outline-none focus:ring-1 focus:ring-primary'
                                placeholder='Username'
                                required
                            />
                        </div>
                        <div>
                            <label className='block text-xs font-semibold text-gray-500 mb-1 ml-1'>Password</label>
                            <input
                                type='password'
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className='w-full border border-gray-400 rounded-md px-4 py-3 text-lg focus:outline-none focus:ring-1 focus:ring-primary'
                                placeholder='Password'
                                required
                            />
                        </div>
                        <div className='pt-2'>
                            <button
                                type='submit'
                                disabled={loading}
                                className='w-full bg-primary text-white font-bold py-3 px-6 rounded-full hover:bg-secondary transition-all text-lg shadow-sm hover:shadow-md'
                            >
                                {loading ? <Loader className='w-6 h-6 animate-spin mx-auto' /> : "Sign in"}
                            </button>
                        </div>
                    </form>

                    <div className='pt-4'>
                        <p className='text-gray-600'>
                            New to LinkedIn?{" "}
                            <Link to='/signup' className='text-primary font-bold hover:underline'>
                                Join now
                            </Link>
                        </p>
                    </div>
                </div>

                <div className='hidden lg:flex justify-center'>
                    <img
                        src='https://static.licdn.com/aero-v1/arw/static-assets/content/ghost/signin/signin-illustration.svg'
                        alt='LinkedIn Illustration'
                        className='w-full max-w-[500px]'
                    />
                </div>
            </main>
        </div>
    );
};

export default LoginPage;
