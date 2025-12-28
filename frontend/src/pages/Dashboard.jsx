import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';

const Inbox = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMessages = () => {
        api.get('chat/messages/inbox/')
            .then(res => {
                setMessages(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load messages", err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    if (loading) return <div>Loading messages...</div>;

    if (messages.length === 0) return (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            No messages yet.
        </div>
    );

    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-navy-900 dark:text-white mb-6">Inbox</h2>
            {messages.map(msg => (
                <div key={msg.id} className="border border-gray-100 dark:border-navy-700 rounded-lg p-4 hover:shadow-md transition-shadow dark:bg-navy-900">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <span className="font-bold text-navy-900 dark:text-white">{msg.sender_username}</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">re: {msg.property_title || 'General Inquiry'}</span>
                        </div>
                        <span className="text-xs text-gray-400">{new Date(msg.timestamp).toLocaleDateString()}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300">{msg.content}</p>
                </div>
            ))}
        </div>
    );
};

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('profile');
    const [myListings, setMyListings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (activeTab === 'listings' && user) {
            fetchMyListings();
        }
    }, [activeTab, user]);

    const fetchMyListings = () => {
        setLoading(true);
        // In a real app, we would have a specific endpoint like /listings/me/
        // For now, we fetch all and filter client-side or use search if backend supports it
        api.get('listings/')
            .then(res => {
                // Filter listings where seller matches current user
                // specific implementation depends on API response structure
                const userListings = res.data.results ? res.data.results.filter(l => l.seller === user.user_id || l.seller_username === user.username) : [];
                // Note: user_id check might fail if serializer doesn't return ID. Using username safest for this demo config.
                // Better approach: Let's assume we filter by username for now as it's visible.
                const filtered = res.data.filter ? res.data.filter(l => l.seller_username === user.username) : [];
                setMyListings(filtered);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch listings", err);
                setLoading(false);
            });
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this listing?")) {
            try {
                await api.delete(`listings/${id}/`);
                setMyListings(myListings.filter(item => item.id !== id));
            } catch (err) {
                console.error("Failed to delete", err);
                alert("Failed to delete listing.");
            }
        }
    };

    if (!user) return <div className="pt-32 text-center">Please log in to view dashboard.</div>;

    return (
        <div className="pt-24 pb-20 px-4 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Sidebar */}
                <div className="md:col-span-1">
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <div className="text-center mb-6">
                            <div className="w-20 h-20 bg-navy-900 rounded-full mx-auto flex items-center justify-center text-gold-500 text-3xl font-bold font-serif mb-3">
                                {user.username.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="text-xl font-bold text-navy-900">{user.username}</h2>
                            <p className="text-xs text-gray-500 uppercase tracking-widest">{user.is_seller ? 'Seller Account' : 'Buyer Account'}</p>
                        </div>

                        <nav className="space-y-2">
                            <button
                                onClick={() => setActiveTab('profile')}
                                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${activeTab === 'profile' ? 'bg-gold-50 text-gold-600 border-l-4 border-gold-500' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                My Profile
                            </button>
                            <button
                                onClick={() => setActiveTab('listings')}
                                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${activeTab === 'listings' ? 'bg-gold-50 text-gold-600 border-l-4 border-gold-500' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                My Listings
                            </button>
                            <button
                                onClick={() => setActiveTab('saved')}
                                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${activeTab === 'saved' ? 'bg-gold-50 text-gold-600 border-l-4 border-gold-500' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                Saved Homes
                            </button>
                            <button
                                onClick={() => setActiveTab('inbox')}
                                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${activeTab === 'inbox' ? 'bg-gold-50 text-gold-600 border-l-4 border-gold-500' : 'text-gray-600 hover:bg-gray-50'}`}
                            >
                                Inbox
                            </button>
                        </nav>

                        <div className="mt-8 pt-8 border-t border-gray-100">
                            <button onClick={logout} className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors font-medium">
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="md:col-span-3">
                    {activeTab === 'profile' && (
                        <div className="bg-white rounded-xl shadow-lg p-8">
                            <h2 className="text-2xl font-serif font-bold text-navy-900 mb-6">Profile Settings</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Username</label>
                                    <input type="text" value={user.username} disabled className="w-full bg-gray-100 border border-gray-200 rounded px-4 py-3 text-gray-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Email Address</label>
                                    <input type="email" value={user.email || 'user@example.com'} disabled className="w-full bg-gray-100 border border-gray-200 rounded px-4 py-3 text-gray-500" />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-bold text-gray-500 mb-2">Account Type</label>
                                    <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-between">
                                        <div>
                                            <p className="font-bold text-navy-900">{user.is_seller ? 'Real Estate Agent / Seller' : 'Home Buyer'}</p>
                                            <p className="text-sm text-gray-500">You have full access to list and manage properties.</p>
                                        </div>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full uppercase">Active</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'listings' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-serif font-bold text-navy-900">My Property Listings</h2>
                                <a href="/add-property" className="px-4 py-2 bg-navy-900 text-white rounded-lg font-bold hover:bg-navy-800 transition shadow">
                                    + Create New
                                </a>
                            </div>

                            {loading ? (
                                <div className="text-center py-12">Loading listings...</div>
                            ) : myListings.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {myListings.map(property => (
                                        <div key={property.id} className="relative group">
                                            <PropertyCard property={property} />
                                            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <a href={`/edit-property/${property.id}`} className="bg-white text-navy-900 p-2 rounded-full shadow hover:bg-gold-500 transition-colors flex items-center justify-center" title="Edit">
                                                    ✏️
                                                </a>
                                                <button
                                                    onClick={() => handleDelete(property.id)}
                                                    className="bg-white text-red-500 p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition-colors"
                                                    title="Delete"
                                                >
                                                    🗑️
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white rounded-xl shadow p-12 text-center">
                                    <div className="text-6xl mb-4">🏠</div>
                                    <h3 className="text-xl font-bold text-navy-900 mb-2">No Listings Yet</h3>
                                    <p className="text-gray-500 mb-6">You haven't posted any properties yet.</p>
                                    <a href="/add-property" className="text-gold-600 font-bold hover:underline">Start Listing Now &rarr;</a>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'saved' && (
                        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                            <div className="text-6xl mb-4">❤️</div>
                            <h2 className="text-2xl font-serif font-bold text-navy-900 mb-2">Saved Homes</h2>
                            <p className="text-gray-500">Your saved properties will appear here.</p>
                            <p className="text-sm text-gray-400 mt-4">(Feature coming soon with backend integration)</p>
                        </div>
                    )}

                    {activeTab === 'inbox' && (
                        <div className="bg-white dark:bg-navy-800 rounded-xl shadow-lg p-8">
                            <Inbox />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
