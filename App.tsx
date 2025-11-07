
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import WeatherChart from './components/WeatherChart';
import { fetchWeatherData } from './services/weatherService';
import { Region, WeatherMetric, ChartData } from './types';
import { WEATHER_METRICS } from './constants';

const App: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<Region>(Region.JEJU_CITY);
  const [selectedMetric, setSelectedMetric] = useState<WeatherMetric>(WeatherMetric.TEMPERATURE);
  
  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);

  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(formatDate(sevenDaysAgo));
  const [endDate, setEndDate] = useState(formatDate(today));
  
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (new Date(startDate) > new Date(endDate)) {
        setError('시작일은 종료일보다 이전이어야 합니다.');
        setChartData(null);
        return;
      }
      const data = await fetchWeatherData(
        selectedRegion,
        selectedMetric,
        new Date(startDate),
        new Date(endDate)
      );
      setChartData(data);
    } catch (err) {
      setError('데이터를 불러오는 중 오류가 발생했습니다.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedRegion, selectedMetric, startDate, endDate]);

  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedMetricInfo = WEATHER_METRICS.find(m => m.id === selectedMetric)!;

  const renderChartContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center h-full bg-slate-800 rounded-xl">
          <div className="text-center text-slate-400">
            <svg className="animate-spin mx-auto h-10 w-10 text-sky-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="mt-4 text-lg">데이터를 불러오는 중입니다...</p>
          </div>
        </div>
      );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-full bg-red-900/20 border border-red-500 text-red-300 rounded-xl p-4">
                <p>{error}</p>
            </div>
        );
    }

    if (!chartData || chartData.length === 0) {
      return (
        <div className="flex justify-center items-center h-full bg-slate-800 rounded-xl">
          <div className="text-center text-slate-400">
             <p className="text-lg">조회된 데이터가 없습니다.</p>
             <p className="text-sm">다른 조건으로 검색해보세요.</p>
          </div>
        </div>
      );
    }

    return <WeatherChart data={chartData} metric={selectedMetricInfo} />;
  };

  return (
    <div className="min-h-screen text-white p-4 sm:p-6">
      <Header />
      <main className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Controls
            selectedRegion={selectedRegion}
            setSelectedRegion={setSelectedRegion}
            selectedMetric={selectedMetric}
            setSelectedMetric={setSelectedMetric}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-2 min-h-[26rem]">
          {renderChartContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
