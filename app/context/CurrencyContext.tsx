'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type CurrencyTypes = 'NGN' | 'USD' | 'GBP';

interface CurrencyContextType {
    currency: CurrencyTypes;
    setCurrency: (currency: CurrencyTypes) => void;
    formatPrice: (amountInNGN: number) => { symbol: string; value: string };
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Define exchange rates based on NGN
const RATES: Record<CurrencyTypes, number> = {
    NGN: 1,
    USD: 1 / 1500, // 1 USD = 1500 NGN
    GBP: 1 / 1900, // 1 GBP = 1900 NGN
};

const SYMBOLS: Record<CurrencyTypes, string> = {
    NGN: '₦',
    USD: '$',
    GBP: '£',
};

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
    const [currency, setCurrency] = useState<CurrencyTypes>('NGN');

    const formatPrice = (amountInNGN: number) => {
        const rate = RATES[currency];
        const symbol = SYMBOLS[currency];
        const converted = amountInNGN * rate;

        // Use toLocaleString to format with commas
        // Remove cents for NGN, show 2 decimal places for USD/GBP
        const maxDecimals = currency === 'NGN' ? 0 : 2;
        const formattedValue = converted.toLocaleString('en-US', {
            minimumFractionDigits: currency === 'NGN' ? 0 : 0,
            maximumFractionDigits: maxDecimals,
        });

        return { symbol, value: formattedValue };
    };

    return (
        <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice }}>
            {children}
        </CurrencyContext.Provider>
    );
};

export const useCurrency = () => {
    const context = useContext(CurrencyContext);
    if (context === undefined) {
        throw new Error('useCurrency must be used within a CurrencyProvider');
    }
    return context;
};
