export type Plan = 'free' | 'pro' | 'enterprise';
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface Endpoint {
  id: string;
  method: HttpMethod;
  path: string;
  tag: string;
  summary: string;
  description: string;
  plan: Plan;
  operationId: string;
  parameters: Parameter[];
}

export interface Parameter {
  name: string;
  in: 'path' | 'query' | 'header';
  required: boolean;
  description: string;
  schema: {
    type: string;
    enum?: string[];
    default?: string | number;
    minimum?: number;
    maximum?: number;
    example?: string | number;
  };
}

export const ENDPOINTS: Endpoint[] = [
  {
    id: 'get-quote',
    method: 'GET',
    path: '/quotes/{symbol}',
    tag: 'Quotes',
    summary: 'Get real-time quote',
    description: 'Returns a real-time quote for the specified symbol. Data is refreshed every 15 seconds during market hours. Supports equities, ETFs, crypto, and forex pairs.',
    plan: 'free',
    operationId: 'getQuote',
    parameters: [
      { name: 'symbol', in: 'path', required: true, description: 'Ticker symbol (e.g. AAPL, BTC-USD)', schema: { type: 'string', example: 'AAPL' } },
      { name: 'fields', in: 'query', required: false, description: 'Comma-separated fields to return. Returns all if omitted.', schema: { type: 'string', example: 'symbol,price,change,changePercent' } },
    ],
  },
  {
    id: 'batch-quotes',
    method: 'GET',
    path: '/quotes/batch',
    tag: 'Quotes',
    summary: 'Batch quotes',
    description: 'Returns real-time quotes for multiple symbols in a single request. Up to 50 symbols per call.',
    plan: 'pro',
    operationId: 'getBatchQuotes',
    parameters: [
      { name: 'symbols', in: 'query', required: true, description: 'Comma-separated list of ticker symbols (max 50)', schema: { type: 'string', example: 'AAPL,MSFT,GOOGL' } },
    ],
  },
  {
    id: 'price-history',
    method: 'GET',
    path: '/history/{symbol}',
    tag: 'History',
    summary: 'Price history',
    description: 'Returns historical OHLCV price data. Intraday data available for past 2 years; daily data goes back 20+ years.',
    plan: 'free',
    operationId: 'getPriceHistory',
    parameters: [
      { name: 'symbol', in: 'path', required: true, description: 'Ticker symbol', schema: { type: 'string', example: 'AAPL' } },
      { name: 'interval', in: 'query', required: false, description: 'Time interval for each bar', schema: { type: 'string', enum: ['1d', '1w', '1m', '3m', '1y', '5y'], default: '1m' } },
      { name: 'from', in: 'query', required: false, description: 'Start date (ISO 8601)', schema: { type: 'string', example: '2024-01-01' } },
      { name: 'to', in: 'query', required: false, description: 'End date (ISO 8601)', schema: { type: 'string', example: '2024-05-10' } },
    ],
  },
  {
    id: 'symbol-search',
    method: 'GET',
    path: '/search',
    tag: 'Search',
    summary: 'Symbol search',
    description: 'Search for symbols by name or ticker. Returns matching equities, ETFs, cryptocurrencies, and forex pairs.',
    plan: 'free',
    operationId: 'searchSymbols',
    parameters: [
      { name: 'q', in: 'query', required: true, description: 'Search query (ticker or company name)', schema: { type: 'string', example: 'Apple' } },
      { name: 'type', in: 'query', required: false, description: 'Filter by asset type', schema: { type: 'string', enum: ['stock', 'etf', 'crypto', 'forex'] } },
      { name: 'limit', in: 'query', required: false, description: 'Max results (1–50)', schema: { type: 'integer', default: 10, minimum: 1, maximum: 50 } },
    ],
  },
  {
    id: 'list-indices',
    method: 'GET',
    path: '/indices',
    tag: 'Indices',
    summary: 'List major indices',
    description: 'Returns current values and daily change for all major market indices, including US, European, and Asian indices.',
    plan: 'free',
    operationId: 'listIndices',
    parameters: [],
  },
  {
    id: 'get-index',
    method: 'GET',
    path: '/indices/{symbol}',
    tag: 'Indices',
    summary: 'Get specific index',
    description: 'Returns detailed data for a single market index. Supported: SPX, DJI, IXIC, FTSE, DAX, N225, HSI.',
    plan: 'free',
    operationId: 'getIndex',
    parameters: [
      { name: 'symbol', in: 'path', required: true, description: 'Index symbol (e.g. SPX, DJI, IXIC)', schema: { type: 'string', example: 'SPX' } },
    ],
  },
  {
    id: 'exchange-rates',
    method: 'GET',
    path: '/forex/rates',
    tag: 'Forex',
    summary: 'Exchange rates',
    description: 'Returns foreign exchange rates relative to a base currency. Rates updated every 60 seconds.',
    plan: 'pro',
    operationId: 'getForexRates',
    parameters: [
      { name: 'base', in: 'query', required: false, description: 'Base currency code (ISO 4217)', schema: { type: 'string', default: 'USD', example: 'USD' } },
      { name: 'symbols', in: 'query', required: false, description: 'Comma-separated target currency codes', schema: { type: 'string', example: 'EUR,GBP,JPY,CAD' } },
    ],
  },
  {
    id: 'indicators',
    method: 'GET',
    path: '/economy/indicators',
    tag: 'Economy',
    summary: 'Economic indicators',
    description: 'Returns macroeconomic indicator data: GDP growth, inflation, unemployment, and central bank rates.',
    plan: 'enterprise',
    operationId: 'getEconomicIndicators',
    parameters: [
      { name: 'country', in: 'query', required: false, description: 'ISO 3166-1 alpha-2 country code', schema: { type: 'string', default: 'US', example: 'US' } },
      { name: 'indicators', in: 'query', required: false, description: 'Comma-separated indicator names', schema: { type: 'string', enum: ['gdp', 'inflation', 'unemployment', 'interest_rate'], example: 'gdp,inflation' } },
    ],
  },
];

export const ENDPOINT_BY_ID = Object.fromEntries(ENDPOINTS.map((e) => [e.id, e]));
export const ENDPOINT_BY_OPERATION = Object.fromEntries(ENDPOINTS.map((e) => [e.operationId, e]));

export const NAV_SECTIONS = ENDPOINTS.reduce<Record<string, Endpoint[]>>((acc, ep) => {
  if (!acc[ep.tag]) acc[ep.tag] = [];
  acc[ep.tag].push(ep);
  return acc;
}, {});

export const MOCK_RESPONSES: Record<string, unknown> = {
  getQuote: {
    symbol: 'AAPL', name: 'Apple Inc.', price: 189.84, change: 2.15, changePercent: 1.14,
    volume: 54321098, marketCap: 2940000000000, open: 187.69, high: 190.12, low: 187.21,
    previousClose: 187.69, timestamp: '2024-05-10T20:00:00Z',
  },
  getBatchQuotes: {
    quotes: [
      { symbol: 'AAPL', name: 'Apple Inc.', price: 189.84, change: 2.15, changePercent: 1.14, volume: 54321098, timestamp: '2024-05-10T20:00:00Z' },
      { symbol: 'MSFT', name: 'Microsoft Corp.', price: 414.67, change: -1.23, changePercent: -0.30, volume: 23456789, timestamp: '2024-05-10T20:00:00Z' },
      { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 172.34, change: 0.89, changePercent: 0.52, volume: 18765432, timestamp: '2024-05-10T20:00:00Z' },
    ],
    count: 3,
  },
  getPriceHistory: {
    symbol: 'AAPL', interval: '1m', from: '2024-04-10', to: '2024-05-10',
    data: [
      { date: '2024-04-10', open: 178.50, high: 180.12, low: 177.21, close: 179.84, volume: 45123456 },
      { date: '2024-04-11', open: 179.84, high: 182.00, low: 179.10, close: 181.23, volume: 38765432 },
      { date: '2024-05-09', open: 187.69, high: 190.12, low: 187.21, close: 189.84, volume: 54321098 },
    ],
  },
  searchSymbols: {
    results: [
      { symbol: 'AAPL', name: 'Apple Inc.', type: 'stock', exchange: 'NASDAQ' },
      { symbol: 'AAPL.MX', name: 'Apple Inc. (Mexico)', type: 'stock', exchange: 'BMV' },
      { symbol: 'APC', name: 'Apple Hospitality REIT', type: 'stock', exchange: 'NYSE' },
    ],
    total: 3, query: 'Apple',
  },
  listIndices: {
    indices: [
      { symbol: 'SPX', name: 'S&P 500', value: 5234.18, change: 15.32, changePercent: 0.29, timestamp: '2024-05-10T20:00:00Z' },
      { symbol: 'DJI', name: 'Dow Jones Industrial Average', value: 39512.84, change: -89.37, changePercent: -0.23, timestamp: '2024-05-10T20:00:00Z' },
      { symbol: 'IXIC', name: 'NASDAQ Composite', value: 16340.87, change: 78.12, changePercent: 0.48, timestamp: '2024-05-10T20:00:00Z' },
      { symbol: 'FTSE', name: 'FTSE 100', value: 8312.67, change: -23.45, changePercent: -0.28, timestamp: '2024-05-10T20:00:00Z' },
      { symbol: 'DAX', name: 'DAX', value: 18456.23, change: 45.67, changePercent: 0.25, timestamp: '2024-05-10T20:00:00Z' },
    ],
    count: 5,
  },
  getIndex: { symbol: 'SPX', name: 'S&P 500', value: 5234.18, change: 15.32, changePercent: 0.29, timestamp: '2024-05-10T20:00:00Z' },
  getForexRates: {
    base: 'USD', timestamp: '2024-05-10T20:00:00Z',
    rates: { EUR: 0.9234, GBP: 0.7891, JPY: 154.32, CAD: 1.3612, AUD: 1.5123, CHF: 0.9012, CNY: 7.2341, MXN: 17.0234 },
  },
  getEconomicIndicators: {
    country: 'US',
    data: [
      { indicator: 'gdp', value: 2.8, date: '2024-03-31', unit: 'percent_change_annualized' },
      { indicator: 'inflation', value: 3.4, date: '2024-04-30', unit: 'percent_yoy' },
      { indicator: 'unemployment', value: 3.9, date: '2024-04-30', unit: 'percent' },
      { indicator: 'interest_rate', value: 5.50, date: '2024-05-01', unit: 'percent' },
    ],
  },
};
