import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const AddProperty = () => {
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
        longitude: ''
    });
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // List of common countries - in a real app this could be a comprehensive list
    const countries = [
        "USA", "Canada", "UK", "Australia", "India", "Bangladesh", "Germany", "France", "UAE", "Singapore", "Other"
    ];

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        if (e.target.files) {
            setImages(prev => [...prev, ...Array.from(e.target.files)]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const data = new FormData();
            // Append text data
            Object.keys(formData).forEach(key => {
                data.append(key, formData[key]);
            });

            // Append images
            images.forEach(image => {
                data.append('images', image);
            });

            await api.post('listings/', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            navigate('/dashboard'); // Go to dashboard to see the new listing
        } catch (err) {
            console.error(err);
            setError('Failed to create listing. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-24 pb-12 px-4 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-3xl mx-auto bg-white dark:bg-navy-800 rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-navy-900 py-6 px-8">
                    <h1 className="text-3xl font-serif font-bold text-white">List Your Property</h1>
                    <p className="text-gray-400 mt-2">Reach millions of buyers worldwide.</p>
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
                                placeholder="e.g. Luxury Villa in Beverly Hills"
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
                                    placeholder="0.00"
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
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Country</label>
                                <select
                                    name="country"
                                    required
                                    value={formData.country}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 dark:border-navy-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors bg-white dark:bg-navy-900 dark:text-white"
                                >
                                    <option value="">Select Country</option>
                                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">City / Address</label>
                                <input
                                    type="text"
                                    name="location"
                                    required
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full border border-gray-300 dark:border-navy-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors dark:bg-navy-900 dark:text-white"
                                    placeholder="e.g. New York, NY"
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
                            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Description</label>
                            <textarea
                                name="description"
                                required
                                rows="4"
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full border border-gray-300 dark:border-navy-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors dark:bg-navy-900 dark:text-white"
                                placeholder="Describe the key features of your property..."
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

                        {/* Multiple Image Upload */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Property Images (Select Multiple)</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gold-500 transition-colors cursor-pointer bg-gray-50">
                                <input
                                    type="file"
                                    multiple
                                    onChange={handleImageChange}
                                    className="hidden"
                                    id="image-upload"
                                    accept="image/*"
                                />
                                <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                                    <span className="text-4xl mb-2">📸</span>
                                    <span className="text-gold-600 font-bold text-lg hover:underline">Click to Upload Photos</span>
                                    <span className="text-gray-500 text-sm mt-1">or drag and drop here</span>
                                    <span className="text-xs text-gray-400 mt-2">Supports JPG, PNG (Max 5MB each)</span>
                                </label>

                                {images.length > 0 && (
                                    <div className="mt-6 grid grid-cols-3 sm:grid-cols-4 gap-4">
                                        {Array.from(images).map((img, index) => (
                                            <div key={index} className="relative group">
                                                <div className="h-20 w-full bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
                                                    <span className="text-xs text-gray-500 truncate px-2">{img.name}</span>
                                                </div>
                                                <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-sm">✓</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-navy-900 text-white font-bold py-4 rounded-lg hover:bg-navy-800 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </>
                            ) : 'Publish Listing'}
                        </button>
                    </div>
                </form >
            </div >
        </div >
    );
};

export default AddProperty;
