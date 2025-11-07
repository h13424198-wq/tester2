
import { Region, WeatherMetric, ChartData } from '../types';

// Helper function to format date as YYYY-MM-DD
const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

// Mock API to generate fake weather data
export const fetchWeatherData = (
  region: Region,
  metric: WeatherMetric,
  startDate: Date,
  endDate: Date
): Promise<ChartData> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data: ChartData = [];
      let currentDate = new Date(startDate);

      while (currentDate <= endDate) {
        let value: number;
        switch (metric) {
          case WeatherMetric.TEMPERATURE:
            // Simulate seasonal temperature variation
            const month = currentDate.getMonth();
            const baseTemp = month >= 5 && month <= 8 ? 25 : 10;
            value = baseTemp + (Math.random() - 0.5) * 10;
            break;
          case WeatherMetric.HUMIDITY:
            value = 60 + Math.random() * 30;
            break;
          case WeatherMetric.WIND_SPEED:
            value = 3 + Math.random() * 5;
            break;
          case WeatherMetric.PRECIPITATION:
            value = Math.random() > 0.7 ? Math.random() * 20 : 0;
            break;
          default:
            value = 0;
        }

        data.push({
          date: formatDate(currentDate),
          value: parseFloat(value.toFixed(1)),
        });

        currentDate.setDate(currentDate.getDate() + 1);
      }
      resolve(data);
    }, 1000); // Simulate network delay
  });
};
