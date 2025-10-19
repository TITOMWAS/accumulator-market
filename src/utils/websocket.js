// Utility to connect to Deriv WebSocket API and subscribe to candle data
const DERIV_WS_URL = 'wss://ws.deriv.com/websockets/v3';

export function subscribeCandles(symbol, granularity, onCandle) {
  const ws = new WebSocket(DERIV_WS_URL);
  ws.onopen = () => {
    ws.send(
      JSON.stringify({
        ticks_history: symbol,
        style: 'candles',
        granularity,
        count: 100,
        subscribe: 1,
      })
    );
  };
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.candles) {
      onCandle(data.candles);
    } else if (data.candle) {
      onCandle([data.candle]);
    }
  };
  return () => ws.close();
} 