import Navbar from "./Navbar";

const Layout = ({ children }) => {
    return (
        <div className='min-h-screen bg-background font-linkedin'>
            <Navbar />
            <main className='max-w-6xl mx-auto px-4 py-6'>{children}</main>
        </div>
    );
};

export default Layout;
