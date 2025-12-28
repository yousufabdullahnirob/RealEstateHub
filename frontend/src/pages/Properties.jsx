import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import SearchBar from '../components/SearchBar';

const Properties = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        const filters = {
            query: searchParams.get('query') || '',
            property_type: searchParams.get('property_type') || '',
            min_price: searchParams.get('min_price') || '',
            max_price: searchParams.get('max_price') || '',
            min_bedrooms: searchParams.get('min_bedrooms') || '',
        };
        fetchProperties(filters);
    }, [searchParams]);

    const fetchProperties = async (filters = {}) => {
        setLoading(true);
        try {
            // Construct query string
            const params = new URLSearchParams();
            if (filters.query) params.append('search', filters.query);
            if (filters.property_type) params.append('property_type', filters.property_type);
            if (filters.min_price) params.append('min_price', filters.min_price);
            if (filters.max_price) params.append('max_price', filters.max_price);
            if (filters.min_bedrooms) params.append('min_bedrooms', filters.min_bedrooms);

            const res = await api.get(`listings/?${params.toString()}`);
            setProperties(res.data.results || res.data); // Handle pagination if present
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const handleSearch = (filters) => {
        // Update URL params
        const params = {};
        Object.keys(filters).forEach(key => {
            if (filters[key]) params[key] = filters[key];
        });
        setSearchParams(params);
    };

    // Helper to normalize backend data to PropertyCard props
    const mapToCardProps = (item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        location: item.location,
        beds: item.bedrooms || 3,
        baths: item.bathrooms || 2,
        sqft: item.sqft || 2000,
        image: item.images && item.images.length > 0 ? item.images[0].image : null,
        type: item.property_type || 'Sale',
        country: item.country
    });

    return (
        <div className="pt-24 px-4 max-w-7xl mx-auto min-h-screen pb-20">
            <div className="flex flex-col justify-between items-center mb-12 gap-8">
                <div className="text-center">
                    <h1 className="text-4xl font-serif font-bold text-navy-900 mb-2">Exclusive Listings</h1>
                    <p className="text-gray-500">Discover properties that match your lifestyle.</p>
                </div>

                <div className="w-full">
                    <SearchBar onSearch={handleSearch} />
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="h-96 bg-gray-200 rounded-xl animate-pulse"></div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.length > 0 ? (
                        properties.map(item => (
                            <PropertyCard key={item.id} property={mapToCardProps(item)} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-20 text-gray-500">
                            No properties found matching your search.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Properties;
