import React from 'react';

const PositionTable = ({ positions }) => {
    const formatCurrency = (amount, currency) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount);
    };

    const getFlag = (currency) => {
        const flags = {
            USD: '🇺🇸',
            EUR: '🇪🇺',
            TRY: '🇹🇷',
            CHF: '🇨🇭',
        };
        return flags[currency] || '🏳️';
    };

    return (
        <div className="glass-panel position-table-container">
            <table className="position-table">
                <thead>
                    <tr>
                        <th>Currency</th>
                        <th>Position Amount</th>
                        <th>USD Equivalent</th>
                    </tr>
                </thead>
                <tbody>
                    {positions.map((pos) => (
                        <tr key={pos.currency}>
                            <td>
                                <div className="currency-cell">
                                    <span className="currency-flag">{getFlag(pos.currency)}</span>
                                    {pos.currency}
                                </div>
                            </td>
                            <td className="amount-cell">
                                {formatCurrency(pos.amount, pos.currency)}
                            </td>
                            <td className="amount-cell usd-equivalent">
                                {formatCurrency(pos.usdEquivalent, 'USD')}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PositionTable;
