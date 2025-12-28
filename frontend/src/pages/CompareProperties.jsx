import { useCompare } from '../context/CompareContext';
import { Link } from 'react-router-dom';

const CompareProperties = () => {
    const { compareList, removeFromCompare, clearCompare } = useCompare();

    if (compareList.length === 0) {
        return (
            <div className="pt-32 pb-20 px-4 min-h-screen text-center">
                <h1 className="text-3xl font-serif font-bold text-navy-900 mb-4">Compare Properties</h1>
                <p className="text-gray-500 mb-8">You haven't selected any properties to compare.</p>
                <Link to="/properties" className="bg-gold-500 text-navy-900 px-6 py-3 rounded-full font-bold hover:bg-gold-400 transition-colors">
                    Browse Properties
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto min-h-screen">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-serif font-bold text-navy-900">Compare Properties</h1>
                <button
                    onClick={clearCompare}
                    className="text-red-500 hover:text-red-700 font-semibold"
                >
                    Clear All
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full bg-white shadow-xl rounded-2xl overflow-hidden">
                    <thead>
                        <tr>
                            <th className="p-4 bg-gray-50 text-left text-gray-500 font-semibold border-b">Feature</th>
                            {compareList.map(property => (
                                <th key={property.id} className="p-4 bg-gray-50 text-left border-b min-w-[250px]">
                                    <div className="relative">
                                        <button
                                            onClick={() => removeFromCompare(property.id)}
                                            className="absolute -top-2 -right-2 text-red-400 hover:text-red-600"
                                        >
                                            ✕
                                        </button>
                                        <img
                                            src={property.images && property.images.length > 0 ? property.images[0].image : 'https://via.placeholder.com/300x200'}
                                            alt={property.title}
                                            className="w-full h-40 object-cover rounded-lg mb-3"
                                        />
                                        <Link to={`/properties/${property.id}`} className="text-navy-900 font-bold hover:text-gold-600 block text-lg mb-1">
                                            {property.title}
                                        </Link>
                                        <p className="text-gold-600 font-bold text-xl">
                                            ${new Intl.NumberFormat('en-US').format(property.price)}
                                        </p>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border-b hover:bg-gray-50">
                            <td className="p-4 font-semibold text-gray-700">Location</td>
                            {compareList.map(property => (
                                <td key={property.id} className="p-4 text-gray-600">{property.location}, {property.country}</td>
                            ))}
                        </tr>
                        <tr className="border-b hover:bg-gray-50">
                            <td className="p-4 font-semibold text-gray-700">Type</td>
                            {compareList.map(property => (
                                <td key={property.id} className="p-4 text-gray-600">{property.property_type}</td>
                            ))}
                        </tr>
                        <tr className="border-b hover:bg-gray-50">
                            <td className="p-4 font-semibold text-gray-700">Bedrooms</td>
                            {compareList.map(property => (
                                <td key={property.id} className="p-4 text-gray-600">{property.bedrooms || 'N/A'}</td>
                            ))}
                        </tr>
                        <tr className="border-b hover:bg-gray-50">
                            <td className="p-4 font-semibold text-gray-700">Bathrooms</td>
                            {compareList.map(property => (
                                <td key={property.id} className="p-4 text-gray-600">{property.bathrooms || 'N/A'}</td>
                            ))}
                        </tr>
                        <tr className="border-b hover:bg-gray-50">
                            <td className="p-4 font-semibold text-gray-700">Square Feet</td>
                            {compareList.map(property => (
                                <td key={property.id} className="p-4 text-gray-600">{property.sqft ? `${property.sqft} sqft` : 'N/A'}</td>
                            ))}
                        </tr>
                        <tr>
                            <td className="p-4"></td>
                            {compareList.map(property => (
                                <td key={property.id} className="p-4">
                                    <Link
                                        to={`/properties/${property.id}`}
                                        className="block w-full text-center bg-navy-900 text-white py-2 rounded-lg font-bold hover:bg-navy-800 transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CompareProperties;
