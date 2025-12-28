const Terms = () => {
    return (
        <div className="pt-24 pb-20 px-4 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-lg">
                <h1 className="text-4xl font-serif font-bold text-navy-900 mb-8">Terms of Service</h1>

                <div className="space-y-6 text-gray-600 leading-relaxed">
                    <p>Last updated: December 28, 2025</p>

                    <h2 className="text-2xl font-bold text-navy-900 mt-8">1. Agreement to Terms</h2>
                    <p>
                        By accessing our website, you agree to be bound by these Terms of Service and to comply with all applicable laws and regulations.
                        If you do not agree with any of these terms, you are prohibited from using or accessing this site.
                    </p>

                    <h2 className="text-2xl font-bold text-navy-900 mt-8">2. Use License</h2>
                    <p>
                        Permission is granted to temporarily download one copy of the materials (information or software) on RealEstateHub's website for personal,
                        non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>modify or copy the materials;</li>
                        <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                        <li>attempt to decompile or reverse engineer any software contained on RealEstateHub's website;</li>
                        <li>remove any copyright or other proprietary notations from the materials; or</li>
                        <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-navy-900 mt-8">3. Disclaimer</h2>
                    <p>
                        The materials on RealEstateHub's website are provided on an 'as is' basis. RealEstateHub makes no warranties, expressed or implied,
                        and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability,
                        fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                    </p>

                    <h2 className="text-2xl font-bold text-navy-900 mt-8">4. Limitations</h2>
                    <p>
                        In no event shall RealEstateHub or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit,
                        or due to business interruption) arising out of the use or inability to use the materials on RealEstateHub's website.
                    </p>

                    <h2 className="text-2xl font-bold text-navy-900 mt-8">5. Governing Law</h2>
                    <p>
                        These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction
                        of the courts in that location.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Terms;
