import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
    const navigate = useNavigate();

    const handleSearch = (filters) => {
        const params = new URLSearchParams();
        if (filters.query) params.append('query', filters.query);
        if (filters.property_type) params.append('property_type', filters.property_type);
        if (filters.min_price) params.append('min_price', filters.min_price);
        if (filters.max_price) params.append('max_price', filters.max_price);
        if (filters.min_bedrooms) params.append('min_bedrooms', filters.min_bedrooms);

        navigate(`/properties?${params.toString()}`);
    };

    // Dummy data for featured properties
    const featuredProperties = [
        {
            id: 1,
            title: "Modern Luxury Villa",
            price: 2500000,
            location: "Beverly Hills, CA",
            beds: 5,
            baths: 4,
            sqft: 4200,
            image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            type: "Sale"
        },
        {
            id: 2,
            title: "Downtown Penthouse",
            price: 1800000,
            location: "New York, NY",
            beds: 3,
            baths: 2,
            sqft: 2100,
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            type: "Rent"
        },
        {
            id: 3,
            title: "Seaside Retreat",
            price: 950000,
            location: "Miami, FL",
            beds: 4,
            baths: 3,
            sqft: 2800,
            image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            type: "Sale"
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Hero Section */}
            <div className="relative h-screen min-h-[600px] flex items-center justify-center">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                        alt="Luxury Home"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-navy-900/60 mix-blend-multiply"></div>
                </div>

                {/* Hero Content */}
                <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col items-center text-center">
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-lg leading-tight">
                        Discover Your <span className="text-gold-500">Dream Life</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-light">
                        Exclusive listings for the discerning few. Buy, sell, and rent distinct properties in the world's most desirable locations.
                    </p>

                    <SearchBar onSearch={handleSearch} />

                    <div className="mt-12 flex items-center gap-8 text-white/80 text-sm font-medium tracking-widest">
                        <span>TRUSTED BY 1000+ CUSTOMERS</span>
                        <span className="w-16 h-[1px] bg-white/30"></span>
                        <span>PREMIUM PARTNERS</span>
                    </div>
                </div>
            </div>

            {/* Featured Properties Section */}
            <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-serif font-bold text-navy-900 dark:text-white mb-2">Featured Residences</h2>
                        <p className="text-gray-500 dark:text-gray-400">Curated selection of our finest properties.</p>
                    </div>
                    <button onClick={() => navigate('/properties')} className="hidden md:block text-navy-900 dark:text-gold-500 font-bold hover:text-gold-600 transition-colors">
                        View All Properties &rarr;
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProperties.map(prop => (
                        <PropertyCard key={prop.id} property={prop} />
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <button onClick={() => navigate('/properties')} className="text-navy-900 dark:text-gold-500 font-bold hover:text-gold-600 transition-colors">
                        View All Properties &rarr;
                    </button>
                </div>
            </section>

            {/* Statistics / Trust Section */}
            <section className="bg-navy-900 py-20 text-white">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div>
                        <div className="text-5xl font-serif font-bold text-gold-500 mb-2">1,200+</div>
                        <div className="text-gray-400 uppercase tracking-widest text-sm">Premium Listings</div>
                    </div>
                    <div>
                        <div className="text-5xl font-serif font-bold text-gold-500 mb-2">$5.2B</div>
                        <div className="text-gray-400 uppercase tracking-widest text-sm">Property Value Sold</div>
                    </div>
                    <div>
                        <div className="text-5xl font-serif font-bold text-gold-500 mb-2">15+</div>
                        <div className="text-gray-400 uppercase tracking-widest text-sm">Years of Experience</div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-gray-100 dark:bg-navy-800">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-serif font-bold text-navy-900 dark:text-white mb-12">Client Testimonials</h2>
                    <div className="bg-white dark:bg-navy-900 p-8 rounded-2xl shadow-xl relative">
                        <div className="text-6xl text-gold-500 opacity-20 absolute top-4 left-4 font-serif">"</div>
                        <p className="text-gray-600 dark:text-gray-300 text-xl italic mb-6 leading-relaxed">
                            "RealEstateHub helped us find our dream vacation home in record time. The 3D tours were incredibly detailed, and the agent support was world-class. Highly recommended for anyone looking for luxury properties."
                        </p>
                        <div className="flex items-center justify-center gap-4">
                            <img
                                src="https://randomuser.me/api/portraits/women/44.jpg"
                                alt="Client"
                                className="w-12 h-12 rounded-full border-2 border-gold-500"
                            />
                            <div className="text-left">
                                <div className="font-bold text-navy-900 dark:text-white">Sarah Jenkins</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400">Homebuyer, Miami</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 px-4 text-center">
                <div className="max-w-5xl mx-auto bg-gradient-to-r from-navy-900 to-navy-800 rounded-3xl p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 -ml-16 -mb-16"></div>

                    <div className="relative z-10">
                        <h2 className="text-4xl font-serif font-bold text-white mb-6">Ready to find your new home?</h2>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                            Join thousands of satisfied customers who found their perfect property with RealEstateHub.
                        </p>
                        <button
                            onClick={() => navigate('/register')}
                            className="bg-gold-500 text-navy-900 font-bold py-4 px-10 rounded-full hover:bg-gold-400 transition-transform transform hover:scale-105 shadow-lg"
                        >
                            Get Started Now
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
