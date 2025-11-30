export interface AQIResponse {
  status: string;
  data: {
    aqi: number;
    idx: number;
    city: {
      name: string;
      url: string;
      geo: number[];
    };
    dominentpol?: string;
    iaqi?: {
      [key: string]: {
        v: number;
      };
    };
    time?: {
      s: string;
      tz: string;
      v: number;
    };
    forecast?: {
      daily?: {
        [key: string]: Array<{
          avg: number;
          day: string;
          max: number;
          min: number;
        }>;
      };
    };
  };
  cached?: boolean;
  cached_at?: string;
}

export interface PollutantInfo {
  name: string;
  value: number;
  unit: string;
  description: string;
}
