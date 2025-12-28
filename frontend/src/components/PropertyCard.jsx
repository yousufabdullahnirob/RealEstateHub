import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';

const PropertyCard = ({ property }) => {
    const { compareList, addToCompare, removeFromCompare } = useCompare();
    const isInCompare = compareList.some(item => item.id === property?.id);

    // Fallback data if prop is missing (for development preview)
    const {
        id = 1,
        title = "Modern Luxury Villa",
        price = 1250000,
        location = "Beverly Hills, CA",
        beds = 4,
        baths = 3,
        sqft = 3500,
        image = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
        type = "Sale"
    } = property || {};

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(price);
    };

    return (
        <div className="bg-white dark:bg-navy-800 rounded-xl overflow-hidden shadow-lg border border-gray-100 dark:border-navy-700 hover:shadow-2xl transition-all duration-300 group">
            <div className="relative h-64 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-navy-900/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                    For {type}
                </div>
                <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-navy-900/90 backdrop-blur-sm text-navy-900 dark:text-gold-500 px-3 py-1 rounded-lg font-bold">
                    {formatPrice(price)}
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-navy-900 dark:text-white font-serif mb-1 line-clamp-1">{title}</h3>
                        <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center">
                            <span className="mr-1">📍</span> {location}, {property.country || "Intl"}
                        </p>
                    </div>
                </div>

                <div className="flex justify-between items-center py-4 border-t border-gray-100 dark:border-navy-700 text-gray-600 dark:text-gray-300 text-sm">
                    <div className="flex items-center gap-1">
                        <span>🛏️</span>
                        <span className="font-semibold">{beds}</span> Beds
                    </div>
                    <div className="flex items-center gap-1">
                        <span>🚿</span>
                        <span className="font-semibold">{baths}</span> Baths
                    </div>
                    <div className="flex items-center gap-1">
                        <span>dh</span>
                        <span className="font-semibold">{sqft}</span> Sqft
                    </div>
                </div>

                <button
                    onClick={(e) => {
                        e.preventDefault();
                        if (isInCompare) {
                            removeFromCompare(id);
                        } else {
                            addToCompare(property);
                        }
                    }}
                    className={`block w-full text-center text-sm font-semibold py-2 rounded-lg transition-colors border mb-2 ${isInCompare ? 'bg-gold-100 dark:bg-gold-900/30 text-navy-900 dark:text-gold-400 border-gold-300 dark:border-gold-700' : 'bg-white dark:bg-navy-700 text-gray-500 dark:text-gray-300 border-gray-200 dark:border-navy-600 hover:border-gold-500 hover:text-gold-600 dark:hover:text-gold-400'}`}
                >
                    {isInCompare ? '✓ Added to Compare' : '+ Add to Compare'}
                </button>

                <Link
                    to={`/properties/${id}`}
                    className="block w-full text-center bg-gray-50 dark:bg-navy-700 hover:bg-navy-900 text-navy-900 dark:text-white hover:text-white font-semibold py-3 rounded-lg transition-colors border border-gray-200 dark:border-navy-600 hover:border-navy-900 dark:hover:border-navy-900 mt-2"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default PropertyCard;
