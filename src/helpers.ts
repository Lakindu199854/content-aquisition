export function getSymbolPair(symbol: string) {
  const [unit, _usdt] = symbol.split('USDT');
  return [unit, 'USDT'];
}
