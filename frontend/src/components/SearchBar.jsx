import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');
    const [propertyType, setPropertyType] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [bedrooms, setBedrooms] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch({
            query,
            property_type: propertyType,
            min_price: minPrice,
            max_price: maxPrice,
            min_bedrooms: bedrooms
        });
    };

    return (
        <form onSubmit={handleSearch} className="w-full max-w-5xl bg-white rounded-xl shadow-2xl p-6 flex flex-col gap-4 transform transition-all hover:scale-[1.01]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-1">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Location</label>
                    <input
                        type="text"
                        placeholder="City, Address..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full border-b-2 border-gray-200 focus:border-navy-900 outline-none py-2 text-gray-700 bg-transparent"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Type</label>
                    <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full border-b-2 border-gray-200 focus:border-navy-900 outline-none py-2 text-gray-700 bg-transparent cursor-pointer"
                    >
                        <option value="">Any Type</option>
                        <option value="House">House</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Condo">Condo</option>
                        <option value="Land">Land</option>
                    </select>
                </div>

                <div className="flex gap-2">
                    <div className="w-1/2">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Min Price</label>
                        <input
                            type="number"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            className="w-full border-b-2 border-gray-200 focus:border-navy-900 outline-none py-2 text-gray-700 bg-transparent"
                        />
                    </div>
                    <div className="w-1/2">
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Max Price</label>
                        <input
                            type="number"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            className="w-full border-b-2 border-gray-200 focus:border-navy-900 outline-none py-2 text-gray-700 bg-transparent"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Bedrooms</label>
                    <select
                        value={bedrooms}
                        onChange={(e) => setBedrooms(e.target.value)}
                        className="w-full border-b-2 border-gray-200 focus:border-navy-900 outline-none py-2 text-gray-700 bg-transparent cursor-pointer"
                    >
                        <option value="">Any</option>
                        <option value="1">1+</option>
                        <option value="2">2+</option>
                        <option value="3">3+</option>
                        <option value="4">4+</option>
                        <option value="5">5+</option>
                    </select>
                </div>
            </div>

            <div className="flex justify-end mt-2">
                <button
                    type="submit"
                    className="w-full md:w-auto bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 px-8 rounded-lg flex items-center justify-center transition-colors shadow-lg"
                >
                    Search Properties
                </button>
            </div>
        </form>
    );
};

export default SearchBar;
