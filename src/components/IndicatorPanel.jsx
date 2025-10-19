import React from 'react';

function IndicatorPanel({ rsi, bbWidth, bbWidthAvg, adx, obvSlope, confidence, isAccumulation }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: 8,
      padding: 16,
      marginTop: 24,
      maxWidth: 400,
      background: isAccumulation ? '#e0ffe0' : '#fff',
    }}>
      <h3>Indicator Analysis</h3>
      <div>RSI (14): <b>{rsi?.toFixed(2) ?? '-'}</b></div>
      <div>Bollinger Band Width: <b>{bbWidth?.toFixed(4) ?? '-'}</b></div>
      <div>BB Width 20-period Avg: <b>{bbWidthAvg?.toFixed(4) ?? '-'}</b></div>
      <div>ADX: <b>{adx?.toFixed(2) ?? '-'}</b></div>
      <div>OBV Slope: <b>{obvSlope?.toExponential(2) ?? '-'}</b></div>
      <div style={{ marginTop: 12 }}>
        Confidence Score: <b>{confidence ? (confidence * 100).toFixed(0) + '%' : '-'}</b>
      </div>
      {isAccumulation && <div style={{ color: 'green', marginTop: 8 }}><b>Accumulation Zone Detected!</b></div>}
    </div>
  );
}

export default IndicatorPanel; 