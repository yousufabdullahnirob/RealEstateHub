import { Link, useLocation } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import { useCompare } from '../context/CompareContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { compareList } = useCompare();
    const { theme, toggleTheme } = useTheme(); // Use theme context
    const compareCount = compareList.length;
    const [scrolled, setScrolled] = useState(false);

    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navbarDetails = scrolled || !isHome
        ? "bg-white/90 dark:bg-navy-900/95 backdrop-blur-md shadow-md py-4"
        : "bg-transparent py-6";

    // Text color logic:
    // If transparent & Home: white (force readable on hero)
    // If scrolled or not Home: dark blue (light mode) / white (dark mode)
    const textColor = scrolled || !isHome ? "text-navy-900 dark:text-white" : "text-white";
    const hoverColor = scrolled || !isHome ? "hover:text-gold-600 dark:hover:text-gold-400" : "hover:text-gold-400";

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${navbarDetails}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <Link to="/" className={`text-2xl font-serif font-bold tracking-tight ${textColor}`}>
                        RealEstate<span className="text-gold-500">Hub</span>
                    </Link>

                    <div className="hidden md:flex space-x-8 items-center">
                        <Link to="/" className={`${textColor} ${hoverColor} font-medium transition-colors`}>Home</Link>
                        <Link to="/properties" className={`${textColor} ${hoverColor} font-medium transition-colors`}>Properties</Link>
                        <Link to="/agents" className={`${textColor} ${hoverColor} font-medium transition-colors`}>Agents</Link>
                        <Link to="/compare" className={`${textColor} ${hoverColor} font-medium transition-colors relative`}>
                            Compare
                            {compareCount > 0 && (
                                <span className="absolute -top-2 -right-3 bg-gold-500 text-navy-900 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                                    {compareCount}
                                </span>
                            )}
                        </Link>

                        {/* Theme Toggle */}
                        <button onClick={toggleTheme} className={`${textColor} ${hoverColor} transition-colors p-2 rounded-full hover:bg-gray-100/10`}>
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>

                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link
                                    to="/add-property"
                                    className="px-5 py-2 min-w-[140px] text-center bg-gold-500 text-navy-900 rounded-full font-bold hover:bg-gold-400 transition-all shadow-md"
                                >
                                    + Add Listing
                                </Link>
                                <Link to="/dashboard" className={`${textColor} font-medium hover:underline`}>
                                    Hi, {user.username}
                                </Link>
                                <button
                                    onClick={logout}
                                    className="text-red-500 hover:text-red-700 font-medium text-sm"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className={`${textColor} ${hoverColor} font-medium`}>Login</Link>
                                <Link
                                    to="/add-property"
                                    className="px-6 py-2.5 bg-gold-500 text-navy-900 rounded-full font-bold hover:bg-gold-400 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                >
                                    List Property
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
