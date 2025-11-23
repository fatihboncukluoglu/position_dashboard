import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import ProductSelector from './components/ProductSelector';
import PositionTable from './components/PositionTable';

const MOCK_RATES = {
  USD: 1,
  EUR: 1.08, // 1 EUR = 1.08 USD
  TRY: 0.034, // 1 TRY = 0.034 USD (approx)
  CHF: 1.13, // 1 CHF = 1.13 USD
};

const App = () => {
  const [selectedProduct, setSelectedProduct] = useState('Spot');

  // Generate mock data based on selected product to show interactivity
  const positions = useMemo(() => {
    const currencies = ['USD', 'EUR', 'TRY', 'CHF'];

    // Seed random generator or just use simple math for consistent "random" data per product
    const getAmount = (currency, product) => {
      const base = 10000;
      const productMultiplier = product === 'Spot' ? 1 : product === 'Swap' ? 5 : 2;
      const currencyMultiplier = currency === 'TRY' ? 10 : 1; // More TRY usually
      return base * productMultiplier * currencyMultiplier * (Math.random() * 0.5 + 0.5);
    };

    return currencies.map(currency => {
      const amount = getAmount(currency, selectedProduct);
      return {
        currency,
        amount,
        usdEquivalent: amount * MOCK_RATES[currency]
      };
    });
  }, [selectedProduct]);

  return (
    <Layout>
      <ProductSelector
        selectedProduct={selectedProduct}
        onSelect={setSelectedProduct}
      />
      <PositionTable positions={positions} />
    </Layout>
  );
};

export default App;
