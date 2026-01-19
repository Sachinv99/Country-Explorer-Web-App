import axios from "axios";

const api = axios.create({
  baseURL: "https://countries-api.davegarvey.workers.dev",
  timeout: 10000, // 10 second timeout
});

// HTTP GET request to fetch all countries
export const getCountryData = async () => {
  try {
    const res = await api.get("/countries");

    if (!res.data || !Array.isArray(res.data)) {
      throw new Error("Invalid response format");
    }
    return res.data.map((country) => ({
      name: country.name || "Unknown",
      capital: country.capital || "N/A",
      region: country.region || "N/A",
      population: country.population || 0,
      subregion: country.subregion || "N/A",
      callingCode: country.callingCode || "N/A",
      languages: country.languages || [],
      currency: country.currency || "N/A",
      flag: country.flag || {},
    }));
  } catch (error) {
    console.error("API Error:", error.message);
    throw error; // Re-throw to let component handle it
  }
};
