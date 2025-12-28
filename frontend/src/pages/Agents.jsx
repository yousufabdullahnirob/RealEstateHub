const Agents = () => {
    const agents = [
        {
            id: 1,
            name: "Alexandra Sterling",
            title: "Senior Luxury Broker",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "(555) 123-4567",
            email: "alexandra@realestatehub.com",
            specialty: "Beverly Hills & Hollywood Hills"
        },
        {
            id: 2,
            name: "James Worthington",
            title: "Commercial Real Estate Specialist",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "(555) 987-6543",
            email: "james@realestatehub.com",
            specialty: "Downtown Manhattan & Brooklyn"
        },
        {
            id: 3,
            name: "Sophia Chen",
            title: "International Property Consultant",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "(555) 456-7890",
            email: "sophia@realestatehub.com",
            specialty: "Asian & European Markets"
        },
        {
            id: 4,
            name: "Michael Ross",
            title: "Residential Sales Director",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "(555) 222-3333",
            email: "michael@realestatehub.com",
            specialty: "Family Homes & Estates"
        },
        {
            id: 5,
            name: "Elena Rodriguez",
            title: "Luxury Condo Specialist",
            image: "https://images.unsplash.com/photo-1598550874175-4d7112ee750c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "(555) 777-8888",
            email: "elena@realestatehub.com",
            specialty: "Miami & Coastal Properties"
        },
        {
            id: 6,
            name: "David Blackwood",
            title: "Architecture & Design Expert",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            phone: "(555) 444-9999",
            email: "david@realestatehub.com",
            specialty: "Modern & Historic Renovations"
        }
    ];

    return (
        <div className="pt-24 pb-20 px-4 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-4">Meet Our Agents</h1>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                        Our team of elite professionals is dedicated to finding your perfect property with unmatched expertise and discretion.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {agents.map(agent => (
                        <div key={agent.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                            <div className="h-80 overflow-hidden relative">
                                <img
                                    src={agent.image}
                                    alt={agent.name}
                                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <p className="font-bold mb-1">Contact</p>
                                        <p className="text-sm text-gold-400">{agent.email}</p>
                                        <p className="text-sm">{agent.phone}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-2xl font-serif font-bold text-navy-900 mb-1">{agent.name}</h3>
                                <p className="text-gold-600 font-medium text-sm uppercase tracking-wider mb-4">{agent.title}</p>
                                <div className="w-12 h-1 bg-gray-100 mx-auto mb-4"></div>
                                <p className="text-gray-500 text-sm italic">
                                    "Specializing in {agent.specialty}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Agents;
