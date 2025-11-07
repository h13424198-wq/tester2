
export enum Region {
  JEJU_CITY = 'JEJU_CITY',
  SEOGWIPO = 'SEOGWIPO',
  HALLASAN = 'HALLASAN',
  EAST = 'EAST',
  WEST = 'WEST',
}

export enum WeatherMetric {
  TEMPERATURE = 'TEMPERATURE',
  HUMIDITY = 'HUMIDITY',
  WIND_SPEED = 'WIND_SPEED',
  PRECIPITATION = 'PRECIPITATION',
}

export interface WeatherDataPoint {
  date: string;
  value: number;
}

export type ChartData = WeatherDataPoint[];

export interface RegionOption {
    id: Region;
    name: string;
}

export interface MetricOption {
    id: WeatherMetric;
    name: string;
    unit: string;
    color: string;
}
