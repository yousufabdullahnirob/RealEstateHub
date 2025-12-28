import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import AuthContext from '../context/AuthContext';
import MortgageCalculator from '../components/MortgageCalculator';
import Map from '../components/Map';

const PropertyDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSaved, setIsSaved] = useState(false);
    const [selectedImage, setSelectedImage] = useState(0);
    const [showContactModal, setShowContactModal] = useState(false);
    const [messageContent, setMessageContent] = useState('');

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login');
            return;
        }

        try {
            await api.post('chat/messages/', {
                recipient: property.seller_id,
                property: property.id,
                content: messageContent
            });
            alert('Message sent successfully!');
            setShowContactModal(false);
            setMessageContent('');
        } catch (err) {
            console.error(err);
            alert('Failed to send message.');
        }
    };

    useEffect(() => {
        api.get(`listings/${id}/`)
            .then(res => {
                setProperty(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="pt-24 text-center">Loading...</div>;
    if (!property) return <div className="pt-24 text-center">Property not found</div>;

    return (
        <div className="pt-24 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="space-y-4">
                    {property.images && property.images.length > 0 ? (
                        <>
                            <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-xl border border-gray-100 group relative">
                                <img
                                    src={property.images[selectedImage]?.image}
                                    alt={property.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 pointer-events-none bg-black/10 group-hover:bg-transparent transition-colors" />
                            </div>

                            {property.images.length > 1 && (
                                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                    {property.images.map((img, index) => (
                                        <button
                                            key={img.id}
                                            onClick={() => setSelectedImage(index)}
                                            className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index ? 'border-gold-500 ring-2 ring-gold-200' : 'border-transparent opacity-70 hover:opacity-100'}`}
                                        >
                                            <img src={img.image} alt="Thumbnail" className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="w-full h-96 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500">No Images Available</div>
                    )}
                </div>
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <span className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-semibold inline-block">
                            {property.property_type}
                        </span>
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                            <span>👁️</span>
                            <span>{property.view_count || 0} Views</span>
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold mb-2 text-gray-900 dark:text-white">{property.title}</h1>
                    <p className="text-lg text-gray-500 dark:text-gray-400 mb-6">📍 {property.location}</p>

                    <div className="flex items-center justify-between mb-8">
                        <div className="text-3xl font-bold text-navy-900 dark:text-gold-500 font-serif">
                            ${new Intl.NumberFormat('en-US').format(property.price)}
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setIsSaved(!isSaved)}
                                className={`px-4 py-2 rounded-full border ${isSaved ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-red-500 hover:text-red-500'} transition-all font-bold flex items-center gap-2`}
                            >
                                {isSaved ? '❤️ Saved' : '🤍 Save'}
                            </button>
                            <button
                                onClick={() => setShowContactModal(true)}
                                className="bg-gold-500 text-navy-900 px-6 py-2 rounded-full font-bold hover:bg-gold-400 transition shadow-lg hover:shadow-xl"
                            >
                                Contact Agent
                            </button>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold mb-3 font-serif text-navy-900 dark:text-white">Description</h3>
                    <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8">
                        {property.description}
                    </p>

                    <div className="mb-8">
                        <h3 className="font-bold mb-4 font-serif text-navy-900 dark:text-white">Property Details</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex justify-between border-b border-gray-100 dark:border-navy-700 py-2">
                                <span className="text-gray-500 dark:text-gray-400">Type</span>
                                <span className="font-semibold text-navy-900 dark:text-white">{property.property_type}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 dark:border-navy-700 py-2">
                                <span className="text-gray-500 dark:text-gray-400">Location</span>
                                <span className="font-semibold text-navy-900 dark:text-white text-right">{property.location}, {property.country || "Intl"}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 dark:border-navy-700 py-2">
                                <span className="text-gray-500 dark:text-gray-400">Bedrooms</span>
                                <span className="font-semibold text-navy-900 dark:text-white">{property.bedrooms || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 dark:border-navy-700 py-2">
                                <span className="text-gray-500 dark:text-gray-400">Bathrooms</span>
                                <span className="font-semibold text-navy-900 dark:text-white">{property.bathrooms || 'N/A'}</span>
                            </div>
                        </div>
                    </div>


                    <div className="bg-gray-50 dark:bg-navy-800 p-6 rounded-xl border border-gray-100 dark:border-navy-700 mb-8">
                        <h3 className="font-bold mb-2 text-navy-900 dark:text-white">Seller Info</h3>
                        <p className="mb-4 text-gray-600 dark:text-gray-300">Listed by: <span className="font-semibold text-navy-900 dark:text-gold-400">{property.seller_username || 'RealEstateHub Agent'}</span></p>
                    </div>

                    {/* Interactive Map */}
                    <div className="mb-8">
                        <h3 className="font-bold mb-4 font-serif text-navy-900 dark:text-white">Location Map</h3>
                        {property.latitude && property.longitude ? (
                            <Map lat={property.latitude} lng={property.longitude} locationName={property.title} />
                        ) : (
                            <div className="w-full h-64 bg-gray-100 dark:bg-navy-800 rounded-xl flex items-center justify-center text-gray-400 border border-gray-200 dark:border-navy-700">
                                Map coordinates not available for this property.
                            </div>
                        )}
                    </div>

                    <MortgageCalculator price={Number(property.price)} />
                </div >
            </div >

            {/* Contact Modal */}
            {showContactModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white dark:bg-navy-800 rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
                        <div className="p-6 border-b border-gray-100 dark:border-navy-700 flex justify-between items-center">
                            <h3 className="text-xl font-bold text-navy-900 dark:text-white">Contact Agent</h3>
                            <button onClick={() => setShowContactModal(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                                ✕
                            </button>
                        </div>
                        <form onSubmit={handleSendMessage} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">To</label>
                                <div className="text-navy-900 dark:text-white font-semibold">{property.seller_username}</div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                                <textarea
                                    value={messageContent}
                                    onChange={(e) => setMessageContent(e.target.value)}
                                    required
                                    rows="4"
                                    className="w-full border border-gray-300 dark:border-navy-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-gold-500 outline-none transition-colors dark:bg-navy-900 dark:text-white resize-none"
                                    placeholder="I'm interested in this property..."
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gold-500 text-navy-900 font-bold py-3 rounded-lg hover:bg-gold-400 transition-colors shadow-lg"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div >
    );
};

export default PropertyDetails;
