import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { AQIDisplay } from './components/AQIDisplay';
import { ErrorDisplay } from './components/ErrorDisplay';
import { searchCity } from './services/aqiService';
import { AQIResponse } from './types/aqi';
import { Wind } from 'lucide-react';

function App() {
  const [aqiData, setAqiData] = useState<AQIResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    setLoading(true);
    setError(null);
    setAqiData(null);

    try {
      const data = await searchCity(city);
      setAqiData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Wind className="text-blue-600" size={48} />
            <h1 className="text-5xl font-bold text-gray-800">Air Quality Index</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Search for real-time air quality information for any city around the world
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Powered by WAQI API with intelligent caching for faster results
          </p>
        </header>

        <div className="flex flex-col items-center gap-8">
          <SearchBar onSearch={handleSearch} loading={loading} />

          {error && <ErrorDisplay message={error} />}
          {aqiData && <AQIDisplay data={aqiData} />}

          {!loading && !aqiData && !error && (
            <div className="text-center text-gray-500 mt-8">
              <p className="text-lg">Enter a city name to view its air quality information</p>
              <p className="text-sm mt-2">Try: London, New York, Tokyo, Delhi, or your hometown</p>
            </div>
          )}
        </div>
      </div>

      <footer className="text-center py-8 text-gray-500 text-sm mt-16">
        <p>Data provided by World Air Quality Index Project (WAQI)</p>
        <p className="mt-1">Cache-optimized backend for improved performance</p>
      </footer>
    </div>
  );
}

export default App;
