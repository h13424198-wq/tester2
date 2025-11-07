
import { Region, WeatherMetric, RegionOption, MetricOption } from './types';

export const REGIONS: RegionOption[] = [
  { id: Region.JEJU_CITY, name: '제주시' },
  { id: Region.SEOGWIPO, name: '서귀포시' },
  { id: Region.HALLASAN, name: '한라산' },
  { id: Region.EAST, name: '동부 (성산)' },
  { id: Region.WEST, name: '서부 (한림)' },
];

export const WEATHER_METRICS: MetricOption[] = [
  { id: WeatherMetric.TEMPERATURE, name: '평균 기온', unit: '°C', color: '#f97316' },
  { id: WeatherMetric.HUMIDITY, name: '평균 습도', unit: '%', color: '#3b82f6' },
  { id: WeatherMetric.WIND_SPEED, name: '평균 풍속', unit: 'm/s', color: '#10b981' },
  { id: WeatherMetric.PRECIPITATION, name: '누적 강수량', unit: 'mm', color: '#8b5cf6' },
];
