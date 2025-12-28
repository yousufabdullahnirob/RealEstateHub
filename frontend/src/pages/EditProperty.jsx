import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const EditProperty = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        location: '',
        country: '',
        property_type: 'House',
        bedrooms: '',
        bathrooms: '',
        sqft: '',
        latitude: '',
        longitude: '',
    });
    const [loading, setLoading] = useState(true);
    const [pageError, setPageError] = useState('');
    const [error, setError] = useState('');

    const countries = [
        "USA", "Canada", "UK", "Australia", "India", "Bangladesh", "Germany", "France", "UAE", "Singapore", "Other"
    ];

    useEffect(() => {
        api.get(`listings/${id}/`)
            .then(res => {
                const data = res.data;
                setFormData({
                    title: data.title || '',
                    description: data.description || '',
                    price: data.price || '',
                    location: data.location || '',
                    country: data.country || '',
                    property_type: data.property_type || 'House',
                    bedrooms: data.bedrooms || '',
                    bathrooms: data.bathrooms || '',
                    sqft: data.sqft || '',
                    latitude: data.latitude || '',
                    longitude: data.longitude || '',
                });
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setPageError('Failed to load property details.');
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.patch(`listings/${id}/`, formData); // Patch allows partial updates
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
            setError('Failed to update listing. Please try again.');
            setLoading(false);
        }
    };

    if (loading && !pageError) return <div className="pt-32 text-center text-navy-900 font-bold">Loading property details...</div>;
    if (pageError) return <div className="pt-32 text-center text-red-500 font-bold">{pageError}</div>;

    return (
        <div className="pt-24 pb-12 px-4 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-3xl mx-auto bg-white dark:bg-navy-800 rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-navy-900 py-6 px-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-white">Edit Property</h1>
                        <p className="text-gray-400 mt-2">Update your listing details.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm border border-red-200">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Property Title</label>
                            <input
                                type="text"
                                name="title"
                                required
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full border border-gray-300 dark:border-navy-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors dark:bg-navy-900 dark:text-white"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Price ($)</label>
                                <input
                                    type="number"
                                    name="price"
                                    required
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 dark:border-navy-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors dark:bg-navy-900 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Property Type</label>
                                <select
                                    name="property_type"
                                    value={formData.property_type}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 dark:border-navy-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors bg-white dark:bg-navy-900 dark:text-white"
                                >
                                    <option>House</option>
                                    <option>Apartment</option>
                                    <option>Condo</option>
                                    <option>Land</option>
                                    <option>Commercial</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Country</label>
                                <select
                                    name="country"
                                    required
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors bg-white"
                                >
                                    <option value="">Select Country</option>
                                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">City / Address</label>
                                <input
                                    type="text"
                                    name="location"
                                    required
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Latitude (Optional)</label>
                                <input
                                    type="number"
                                    name="latitude"
                                    step="any"
                                    value={formData.latitude}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors"
                                    placeholder="e.g. 40.7128"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Longitude (Optional)</label>
                                <input
                                    type="number"
                                    name="longitude"
                                    step="any"
                                    value={formData.longitude}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors"
                                    placeholder="e.g. -74.0060"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Description</label>
                            <textarea
                                name="description"
                                required
                                rows="4"
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors"
                            ></textarea>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Bedrooms</label>
                                <input
                                    type="number"
                                    name="bedrooms"
                                    value={formData.bedrooms}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Bathrooms</label>
                                <input
                                    type="number"
                                    name="bathrooms"
                                    value={formData.bathrooms}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">SqFt</label>
                                <input
                                    type="number"
                                    name="sqft"
                                    value={formData.sqft}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 flex gap-4">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="w-1/3 bg-gray-200 text-gray-700 font-bold py-4 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-2/3 bg-gold-500 text-navy-900 font-bold py-4 rounded-lg hover:bg-gold-400 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Updating...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditProperty;
