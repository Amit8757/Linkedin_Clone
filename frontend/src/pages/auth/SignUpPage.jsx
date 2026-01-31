import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signup } from "../../store/authSlice";
import { Loader } from "lucide-react";

const SignUpPage = () => {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { loading } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleSignUp = (e) => {
        e.preventDefault();
        dispatch(signup({ name, username, email, password }));
    };

    return (
        <div className='min-h-screen bg-background flex flex-col items-center py-8 px-4'>
            {/* Logo */}
            <div className='mb-8'>
                <Link to='/'>
                    <div className='flex items-center gap-1'>
                        <span className='text-primary font-bold text-3xl tracking-tighter flex items-center'>
                            Linked<span className='bg-primary text-white px-1 rounded-sm ml-0.5 mt-0.5 text-2xl'>in</span>
                        </span>
                    </div>
                </Link>
            </div>

            <h1 className='text-2xl md:text-3xl font-normal text-gray-900 mb-6 text-center'>
                Make the most of your professional life
            </h1>

            {/* Form Card */}
            <div className='bg-white p-6 rounded-lg shadow-sm border border-gray-200 w-full max-w-md'>
                <form className='space-y-4' onSubmit={handleSignUp}>
                    <div>
                        <label className='block text-sm font-medium text-gray-600 mb-1'>Full name</label>
                        <input
                            type='text'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className='w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary'
                            required
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-600 mb-1'>Username</label>
                        <input
                            type='text'
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className='w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary'
                            required
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-600 mb-1'>Email address</label>
                        <input
                            type='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary'
                            required
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-600 mb-1'>Password (6+ characters)</label>
                        <input
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='w-full border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary'
                            required
                        />
                    </div>

                    <p className='text-xs text-gray-500 text-center leading-relaxed'>
                        By clicking Agree & Join, you agree to the LinkedIn{" "}
                        <span className='text-primary font-semibold hover:underline cursor-pointer'>User Agreement</span>,{" "}
                        <span className='text-primary font-semibold hover:underline cursor-pointer'>Privacy Policy</span>, and{" "}
                        <span className='text-primary font-semibold hover:underline cursor-pointer'>Cookie Policy</span>.
                    </p>

                    <button
                        type='submit'
                        disabled={loading}
                        className='w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-secondary transition duration-200'
                    >
                        {loading ? <Loader className='w-5 h-5 animate-spin mx-auto' /> : "Agree & Join"}
                    </button>
                </form>

                <div className='mt-6 border-t border-gray-200 pt-6 text-center'>
                    <p className='text-gray-600'>
                        Already on LinkedIn?{" "}
                        <Link to='/login' className='text-primary font-bold hover:underline'>
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>

            <p className='mt-6 text-sm text-gray-700'>
                Looking to create a page for a business? <span className='text-primary font-bold hover:underline cursor-pointer'>Get help</span>
            </p>
        </div>
    );
};

export default SignUpPage;
