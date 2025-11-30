export const getAQILevel = (aqi: number): { level: string; color: string; description: string } => {
  if (aqi <= 50) {
    return {
      level: 'Good',
      color: 'bg-green-500',
      description: 'Air quality is satisfactory, and air pollution poses little or no risk.',
    };
  } else if (aqi <= 100) {
    return {
      level: 'Moderate',
      color: 'bg-yellow-500',
      description: 'Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.',
    };
  } else if (aqi <= 150) {
    return {
      level: 'Unhealthy for Sensitive Groups',
      color: 'bg-orange-500',
      description: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.',
    };
  } else if (aqi <= 200) {
    return {
      level: 'Unhealthy',
      color: 'bg-red-500',
      description: 'Some members of the general public may experience health effects; members of sensitive groups may experience more serious health effects.',
    };
  } else if (aqi <= 300) {
    return {
      level: 'Very Unhealthy',
      color: 'bg-purple-700',
      description: 'Health alert: The risk of health effects is increased for everyone.',
    };
  } else {
    return {
      level: 'Hazardous',
      color: 'bg-red-900',
      description: 'Health warning of emergency conditions: everyone is more likely to be affected.',
    };
  }
};

export const getPollutantName = (code: string): string => {
  const pollutants: { [key: string]: string } = {
    pm25: 'PM2.5',
    pm10: 'PM10',
    o3: 'Ozone',
    no2: 'Nitrogen Dioxide',
    so2: 'Sulfur Dioxide',
    co: 'Carbon Monoxide',
    t: 'Temperature',
    p: 'Atmospheric Pressure',
    h: 'Humidity',
    w: 'Wind Speed',
    dew: 'Dew Point',
  };
  return pollutants[code] || code.toUpperCase();
};

export const getPollutantUnit = (code: string): string => {
  const units: { [key: string]: string } = {
    pm25: 'µg/m³',
    pm10: 'µg/m³',
    o3: 'ppb',
    no2: 'ppb',
    so2: 'ppb',
    co: 'ppm',
    t: '°C',
    p: 'hPa',
    h: '%',
    w: 'm/s',
    dew: '°C',
  };
  return units[code] || '';
};

export const getPollutantDescription = (code: string): string => {
  const descriptions: { [key: string]: string } = {
    pm25: 'Fine particulate matter (PM2.5) are tiny particles in the air that reduce visibility and cause the air to appear hazy.',
    pm10: 'Inhalable particles (PM10) with diameters that are generally 10 micrometers and smaller.',
    o3: 'Ground-level ozone is created by chemical reactions between oxides of nitrogen and volatile organic compounds.',
    no2: 'Nitrogen dioxide primarily gets in the air from the burning of fuel.',
    so2: 'Sulfur dioxide is produced from the burning of fossil fuels and natural volcanic activity.',
    co: 'Carbon monoxide is a colorless, odorless gas produced from burning gasoline, wood, propane, charcoal or other fuel.',
    t: 'Current temperature at the monitoring station.',
    p: 'Atmospheric pressure at the monitoring station.',
    h: 'Relative humidity level.',
    w: 'Wind speed measurement.',
    dew: 'The temperature to which air must be cooled to become saturated with water vapor.',
  };
  return descriptions[code] || 'Environmental measurement';
};
