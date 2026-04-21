export const fetchRandomQuote = async () => {
  try {
    // using dummyjson as fallback as quotable.io is unreliable
    const response = await fetch('https://dummyjson.com/quotes/random');
    if (!response.ok) {
      throw new Error('Failed to fetch quote');
    }
    const data = await response.json();
    return data.quote;
  } catch (error) {
    console.error('Error fetching quote:', error);
    return "The quick brown fox jumps over the lazy dog. Programming is the art of algorithm design and the craft of debugging errant code.";
  }
};
