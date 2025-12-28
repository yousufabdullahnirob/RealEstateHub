import { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import api from '../services/api';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [pendingProperties, setPendingProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalProperties: 0,
        pendingApprovals: 0
    });

    // Determine if user is admin (superuser or staff)
    // Note: In a real app, this check should be robust (e.g. specialized API endpoint or token claim)
    // Here we assume if they can access the page, we try to fetch admin data.
    // If the backend returns 403, we handle it.

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        // Ideally, we'd check user.is_staff here if available in the user object
        // For now, we'll try to fetch stats and handle errors if unauthorized.

        const fetchData = async () => {
            try {
                // Fetch unverified properties
                // We use is_verified=false query parameter we just enabled
                const pendingRes = await api.get('listings/?is_verified=false');
                setPendingProperties(pendingRes.data);

                // Fetching overall stats (Mocking for now as we don't have a dedicated stats endpoint yet)
                // In a real verification step, we'd create a specific view for this.
                // We'll calculate what we can from what we have or just mock the counters for UI demonstration
                // pendingApprovals is real.

                // Fetch ALL properties count (verified + unverified)
                // Since our new view logic allows staff to see everything, 
                // we can just make a call to 'listings/' (default paginated) to get the count from response meta if available,
                // or separate endpoint. For simplicity, we will just use the pending count we know.

                setStats({
                    totalUsers: 154, // Mock
                    totalProperties: 1243, // Mock
                    pendingApprovals: pendingRes.data.length
                });

                setLoading(false);
            } catch (err) {
                console.error("Admin Access Error", err);
                // If 403 or logic fail, redirect to home
                navigate('/');
            }
        };

        fetchData();
    }, [user, navigate]);

    const handleApprove = async (id) => {
        try {
            await api.patch(`listings/${id}/`, { is_verified: true });
            // Remove from local state
            setPendingProperties(prev => prev.filter(p => p.id !== id));
            setStats(prev => ({ ...prev, pendingApprovals: prev.pendingApprovals - 1 }));
            alert(`Property #${id} approved successfully!`);
        } catch (err) {
            console.error(err);
            alert("Failed to approve property.");
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm("Are you sure you want to delete this listing?")) return;
        try {
            await api.delete(`listings/${id}/`);
            setPendingProperties(prev => prev.filter(p => p.id !== id));
            setStats(prev => ({ ...prev, pendingApprovals: prev.pendingApprovals - 1 }));
        } catch (err) {
            console.error(err);
            alert("Failed to delete property.");
        }
    };

    if (loading) return <div className="pt-32 text-center">Loading Management Dashboard...</div>;

    return (
        <div className="pt-24 pb-12 px-4 bg-gray-50 dark:bg-navy-900 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-serif font-bold text-navy-900 dark:text-white">Admin Dashboard</h1>
                    <p className="text-gray-500 dark:text-gray-400">Platform Overview & Moderation Queue</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white dark:bg-navy-800 p-6 rounded-xl shadow-lg border-l-4 border-gold-500">
                        <div className="text-gray-500 dark:text-gray-400 font-bold uppercase text-xs tracking-wider">Total Users</div>
                        <div className="text-3xl font-bold text-navy-900 dark:text-white mt-2">{stats.totalUsers}</div>
                    </div>
                    <div className="bg-white dark:bg-navy-800 p-6 rounded-xl shadow-lg border-l-4 border-blue-500">
                        <div className="text-gray-500 dark:text-gray-400 font-bold uppercase text-xs tracking-wider">Live Properties</div>
                        <div className="text-3xl font-bold text-navy-900 dark:text-white mt-2">{stats.totalProperties}</div>
                    </div>
                    <div className="bg-white dark:bg-navy-800 p-6 rounded-xl shadow-lg border-l-4 border-red-500">
                        <div className="text-gray-500 dark:text-gray-400 font-bold uppercase text-xs tracking-wider">Pending Approvals</div>
                        <div className="text-3xl font-bold text-navy-900 dark:text-white mt-2">{stats.pendingApprovals}</div>
                    </div>
                </div>

                {/* Verification Queue */}
                <div className="bg-white dark:bg-navy-800 rounded-xl shadow-xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 dark:border-navy-700 bg-navy-900 flex justify-between items-center">
                        <h2 className="font-bold text-white">Pending Verification ({pendingProperties.length})</h2>
                    </div>

                    {pendingProperties.length === 0 ? (
                        <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                            🎉 All caught up! No properties pending approval.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 dark:bg-navy-900/50 text-gray-500 dark:text-gray-400 text-sm">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Property</th>
                                        <th className="px-6 py-4 font-semibold">Seller</th>
                                        <th className="px-6 py-4 font-semibold">Price</th>
                                        <th className="px-6 py-4 font-semibold">Date</th>
                                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-navy-700">
                                    {pendingProperties.map((prop) => (
                                        <tr key={prop.id} className="hover:bg-gray-50 dark:hover:bg-navy-700/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-12 w-16 bg-gray-200 rounded overflow-hidden">
                                                        {prop.images && prop.images.length > 0 ? (
                                                            <img src={prop.images[0].image} alt="" className="h-full w-full object-cover" />
                                                        ) : (
                                                            <div className="h-full w-full flex items-center justify-center text-xs text-gray-400">No Img</div>
                                                        )}
                                                    </div>
                                                    <div>
                                                        <Link to={`/properties/${prop.id}`} className="font-bold text-navy-900 dark:text-white hover:underline block">
                                                            {prop.title}
                                                        </Link>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400">{prop.location}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                                                {prop.seller_username}
                                            </td>
                                            <td className="px-6 py-4 font-bold text-navy-900 dark:text-gold-500">
                                                ${prop.price.toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                {new Date(prop.created_at).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => handleApprove(prop.id)}
                                                        className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-bold hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors"
                                                    >
                                                        Approve
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(prop.id)}
                                                        className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-3 py-1 rounded-full text-sm font-bold hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
