import { MapPin, Wind, Droplets, Thermometer, Gauge, Clock, Database } from 'lucide-react';
import { AQIResponse } from '../types/aqi';
import { getAQILevel, getPollutantName, getPollutantUnit, getPollutantDescription } from '../utils/aqiUtils';

interface AQIDisplayProps {
  data: AQIResponse;
}

export const AQIDisplay = ({ data }: AQIDisplayProps) => {
  const { level, color, description } = getAQILevel(data.data.aqi);
  const mainPollutants = ['pm25', 'pm10', 'o3', 'no2', 'so2', 'co'];
  const weatherData = ['t', 'p', 'h', 'w'];

  const formatDate = (timestamp?: string) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="w-full max-w-5xl space-y-6 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className={`${color} text-white p-6`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={24} />
                <h2 className="text-2xl font-bold">{data.data.city.name}</h2>
              </div>
              <p className="text-sm opacity-90">
                Coordinates: {data.data.city.geo[0]}, {data.data.city.geo[1]}
              </p>
            </div>
            <div className="text-right">
              <div className="text-6xl font-bold">{data.data.aqi}</div>
              <div className="text-xl font-semibold mt-1">{level}</div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-gray-50 to-white">
          <p className="text-gray-700 text-lg leading-relaxed">{description}</p>

          {data.data.time && (
            <div className="flex items-center gap-2 mt-4 text-gray-600">
              <Clock size={18} />
              <span className="text-sm">Last updated: {formatDate(data.data.time.s)}</span>
            </div>
          )}

          {data.cached && (
            <div className="flex items-center gap-2 mt-2 text-blue-600">
              <Database size={18} />
              <span className="text-sm">Data from cache (faster response)</span>
            </div>
          )}
        </div>
      </div>

      {data.data.iaqi && Object.keys(data.data.iaqi).some(key => mainPollutants.includes(key)) && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Wind size={24} className="text-blue-600" />
            Air Quality Pollutants
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mainPollutants.map(pollutant => {
              const value = data.data.iaqi?.[pollutant];
              if (!value) return null;

              return (
                <div
                  key={pollutant}
                  className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-xl p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800">{getPollutantName(pollutant)}</h4>
                    <span className="text-2xl font-bold text-blue-600">{value.v}</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{getPollutantUnit(pollutant)}</p>
                  <p className="text-sm text-gray-600 leading-snug">{getPollutantDescription(pollutant)}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {data.data.iaqi && Object.keys(data.data.iaqi).some(key => weatherData.includes(key)) && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Thermometer size={24} className="text-orange-600" />
            Weather Conditions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.data.iaqi.t && (
              <div className="bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-xl p-4 text-center">
                <Thermometer className="mx-auto mb-2 text-orange-600" size={28} />
                <div className="text-2xl font-bold text-gray-800">{data.data.iaqi.t.v}°C</div>
                <div className="text-sm text-gray-600">Temperature</div>
              </div>
            )}
            {data.data.iaqi.h && (
              <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-xl p-4 text-center">
                <Droplets className="mx-auto mb-2 text-blue-600" size={28} />
                <div className="text-2xl font-bold text-gray-800">{data.data.iaqi.h.v}%</div>
                <div className="text-sm text-gray-600">Humidity</div>
              </div>
            )}
            {data.data.iaqi.p && (
              <div className="bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-xl p-4 text-center">
                <Gauge className="mx-auto mb-2 text-purple-600" size={28} />
                <div className="text-2xl font-bold text-gray-800">{data.data.iaqi.p.v}</div>
                <div className="text-sm text-gray-600">Pressure (hPa)</div>
              </div>
            )}
            {data.data.iaqi.w && (
              <div className="bg-gradient-to-br from-teal-50 to-white border border-teal-100 rounded-xl p-4 text-center">
                <Wind className="mx-auto mb-2 text-teal-600" size={28} />
                <div className="text-2xl font-bold text-gray-800">{data.data.iaqi.w.v}</div>
                <div className="text-sm text-gray-600">Wind (m/s)</div>
              </div>
            )}
          </div>
        </div>
      )}

      {data.data.dominentpol && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-l-4 border-red-500 rounded-lg p-4">
          <p className="text-gray-800">
            <span className="font-semibold">Dominant Pollutant:</span>{' '}
            {getPollutantName(data.data.dominentpol)}
          </p>
        </div>
      )}
    </div>
  );
};
