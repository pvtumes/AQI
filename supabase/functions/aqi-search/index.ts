import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

const AQI_API_TOKEN = 'demo';
const CACHE_DURATION_MS = 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 100;

interface AQIData {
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
    iaqi?: Record<string, { v: number }>;
    time?: {
      s: string;
      tz: string;
      v: number;
    };
    forecast?: {
      daily?: Record<string, Array<{ avg: number; day: string; max: number; min: number }>>;
    };
    debug?: {
      sync: string;
    };
  };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    const url = new URL(req.url);
    const city = url.searchParams.get('city');

    if (!city || city.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'City parameter is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const normalizedCity = city.trim().toLowerCase();

    const { data: cachedData, error: cacheError } = await supabase
      .from('aqi_cache')
      .select('*')
      .eq('city_name', normalizedCity)
      .gt('expires_at', new Date().toISOString())
      .maybeSingle();

    if (cachedData && !cacheError) {
      console.log(`Cache hit for city: ${normalizedCity}`);
      return new Response(
        JSON.stringify({ ...cachedData.api_response, cached: true, cached_at: cachedData.cached_at }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Cache miss for city: ${normalizedCity}, fetching from API`);

    const apiUrl = `https://api.waqi.info/feed/${encodeURIComponent(city)}/?token=${AQI_API_TOKEN}`;
    const apiResponse = await fetch(apiUrl);
    
    if (!apiResponse.ok) {
      throw new Error(`API request failed: ${apiResponse.status}`);
    }

    const aqiData: AQIData = await apiResponse.json();

    if (aqiData.status !== 'ok') {
      return new Response(
        JSON.stringify({ error: 'City not found or API error', details: aqiData }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { count } = await supabase
      .from('aqi_cache')
      .select('*', { count: 'exact', head: true });

    if (count && count >= MAX_CACHE_ENTRIES) {
      await supabase
        .from('aqi_cache')
        .delete()
        .order('cached_at', { ascending: true })
        .limit(10);
    }

    await supabase
      .from('aqi_cache')
      .delete()
      .eq('city_name', normalizedCity);

    const expiresAt = new Date(Date.now() + CACHE_DURATION_MS).toISOString();
    
    await supabase
      .from('aqi_cache')
      .insert({
        city_name: normalizedCity,
        api_response: aqiData,
        aqi_value: aqiData.data?.aqi || null,
        expires_at: expiresAt,
      });

    return new Response(
      JSON.stringify({ ...aqiData, cached: false }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in aqi-search function:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});