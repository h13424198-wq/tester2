
import React from 'react';
import { REGIONS, WEATHER_METRICS } from '../constants';
import { Region, WeatherMetric } from '../types';

interface ControlsProps {
  selectedRegion: Region;
  setSelectedRegion: (region: Region) => void;
  selectedMetric: WeatherMetric;
  setSelectedMetric: (metric: WeatherMetric) => void;
  startDate: string;
  setStartDate: (date: string) => void;
  endDate: string;
  setEndDate: (date: string) => void;
  onSearch: () => void;
  isLoading: boolean;
}

const InputLabel: React.FC<{ htmlFor: string; children: React.ReactNode }> = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-300 mb-1">
        {children}
    </label>
);

const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
    <select {...props} className={`w-full bg-slate-700 text-white border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition ${props.className || ''}`}>
        {props.children}
    </select>
);

const DateInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
     <input type="date" {...props} className={`w-full bg-slate-700 text-white border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition [color-scheme:dark] ${props.className || ''}`} />
);

const Controls: React.FC<ControlsProps> = ({
  selectedRegion,
  setSelectedRegion,
  selectedMetric,
  setSelectedMetric,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onSearch,
  isLoading,
}) => {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow-2xl flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputLabel htmlFor="region-select">지역 선택</InputLabel>
          <Select
            id="region-select"
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value as Region)}
          >
            {REGIONS.map((region) => (
              <option key={region.id} value={region.id}>
                {region.name}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <InputLabel htmlFor="metric-select">기상 항목</InputLabel>
          <Select
            id="metric-select"
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value as WeatherMetric)}
          >
            {WEATHER_METRICS.map((metric) => (
              <option key={metric.id} value={metric.id}>
                {metric.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <InputLabel htmlFor="start-date">시작일</InputLabel>
          <DateInput
            id="start-date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            max={endDate}
          />
        </div>
        <div>
          <InputLabel htmlFor="end-date">종료일</InputLabel>
          <DateInput
            id="end-date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            min={startDate}
          />
        </div>
      </div>

      <button
        onClick={onSearch}
        disabled={isLoading}
        className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-md hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            조회 중...
          </>
        ) : (
          '데이터 조회'
        )}
      </button>
    </div>
  );
};

export default Controls;

