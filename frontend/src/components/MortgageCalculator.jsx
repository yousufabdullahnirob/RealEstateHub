import { useState, useEffect } from 'react';

const MortgageCalculator = ({ price }) => {
    const [loanAmount, setLoanAmount] = useState(price || 0);
    const [downPayment, setDownPayment] = useState(price * 0.2); // Default 20%
    const [interestRate, setInterestRate] = useState(4.5);
    const [loanTerm, setLoanTerm] = useState(30);
    const [monthlyPayment, setMonthlyPayment] = useState(0);

    useEffect(() => {
        calculatePayment();
    }, [loanAmount, downPayment, interestRate, loanTerm, price]);

    // Update defaults if price prop changes
    useEffect(() => {
        if (price) {
            setLoanAmount(price);
            setDownPayment(price * 0.2);
        }
    }, [price]);

    const calculatePayment = () => {
        const principal = loanAmount - downPayment;
        const monthlyRate = interestRate / 100 / 12;
        const numberOfPayments = loanTerm * 12;

        if (principal <= 0) {
            setMonthlyPayment(0);
            return;
        }

        const payment =
            (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
            (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

        setMonthlyPayment(payment ? payment.toFixed(2) : 0);
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-serif font-bold text-navy-900 mb-6">Mortgage Calculator</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Total Price ($)</label>
                    <input
                        type="number"
                        value={loanAmount}
                        onChange={(e) => setLoanAmount(Number(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-navy-900 font-semibold focus:ring-2 focus:ring-gold-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Down Payment ($)</label>
                    <input
                        type="number"
                        value={downPayment}
                        onChange={(e) => setDownPayment(Number(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-navy-900 font-semibold focus:ring-2 focus:ring-gold-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Interest Rate (%)</label>
                    <input
                        type="number"
                        step="0.1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-navy-900 font-semibold focus:ring-2 focus:ring-gold-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Loan Term (Years)</label>
                    <select
                        value={loanTerm}
                        onChange={(e) => setLoanTerm(Number(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-navy-900 font-semibold focus:ring-2 focus:ring-gold-500 outline-none bg-white"
                    >
                        <option value="30">30 Years</option>
                        <option value="20">20 Years</option>
                        <option value="15">15 Years</option>
                        <option value="10">10 Years</option>
                    </select>
                </div>
            </div>

            <div className="bg-navy-900 rounded-lg p-6 text-center text-white">
                <p className="text-sm text-gray-300 uppercase tracking-widest mb-1">Estimated Monthly Payment</p>
                <div className="text-4xl font-bold font-serif text-gold-500">
                    ${new Intl.NumberFormat('en-US').format(monthlyPayment)}
                    <span className="text-lg text-gray-400 font-normal">/mo</span>
                </div>
            </div>
        </div>
    );
};

export default MortgageCalculator;
