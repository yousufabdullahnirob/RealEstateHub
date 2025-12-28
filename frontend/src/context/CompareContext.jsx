import { createContext, useState, useContext, useEffect } from 'react';

const CompareContext = createContext();

export const useCompare = () => useContext(CompareContext);

export const CompareProvider = ({ children }) => {
    const [compareList, setCompareList] = useState([]);

    // Load from local storage on mount
    useEffect(() => {
        const stored = localStorage.getItem('compareList');
        if (stored) {
            setCompareList(JSON.parse(stored));
        }
    }, []);

    // Save to local storage whenever list changes
    useEffect(() => {
        localStorage.setItem('compareList', JSON.stringify(compareList));
    }, [compareList]);

    const addToCompare = (property) => {
        if (compareList.find(item => item.id === property.id)) {
            alert("Property already in comparison list.");
            return;
        }
        if (compareList.length >= 3) {
            alert("You can only compare up to 3 properties.");
            return;
        }
        setCompareList([...compareList, property]);
    };

    const removeFromCompare = (propertyId) => {
        setCompareList(compareList.filter(item => item.id !== propertyId));
    };

    const clearCompare = () => {
        setCompareList([]);
    };

    return (
        <CompareContext.Provider value={{ compareList, addToCompare, removeFromCompare, clearCompare }}>
            {children}
        </CompareContext.Provider>
    );
};
