import React from 'react';

function MarketSelector({ markets, selected, onChange }) {
  return (
    <div>
      <label htmlFor="market-select">Select Accumulator Market: </label>
      <select
        id="market-select"
        value={selected}
        onChange={e => onChange(e.target.value)}
      >
        {markets.map(market => (
          <option key={market.value} value={market.value}>
            {market.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default MarketSelector; 