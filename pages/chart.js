import { useEffect, useRef } from 'react';
import { createChart, CandlestickSeries, ColorType } from 'lightweight-charts';

const themes = {
  dark: {
    background: '#1a1a2e',
    text: '#e0e0e0',
    grid: '#2a2a4a',
    upColor: '#26a69a',
    downColor: '#ef5350',
    wickUpColor: '#26a69a',
    wickDownColor: '#ef5350',
  },
  light: {
    background: '#ffffff',
    text: '#333333',
    grid: '#e0e0e0',
    upColor: '#26a69a',
    downColor: '#ef5350',
    wickUpColor: '#26a69a',
    wickDownColor: '#ef5350',
  },
};

const Chart = ({ theme = 'dark' }) => {
  const chartContainerRef = useRef(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const colors = themes[theme];

    const chart = createChart(chartContainerRef.current, {
      width: 800,
      height: 400,
      layout: {
        background: {
          type: ColorType.Solid,
          color: colors.background,
        },
        textColor: colors.text,
      },
      grid: {
        vertLines: { color: colors.grid },
        horzLines: { color: colors.grid },
      },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: colors.upColor,
      downColor: colors.downColor,
      borderUpColor: colors.upColor,
      borderDownColor: colors.downColor,
      wickUpColor: colors.wickUpColor,
      wickDownColor: colors.wickDownColor,
    });

    series.setData([
      { time: '2019-04-11', open: 75.00, high: 83.00, low: 72.00, close: 80.01 },
      { time: '2019-04-12', open: 80.01, high: 99.00, low: 78.50, close: 96.63 },
      { time: '2019-04-13', open: 96.63, high: 97.00, low: 74.00, close: 76.64 },
      { time: '2019-04-14', open: 76.64, high: 85.00, low: 73.00, close: 81.89 },
      { time: '2019-04-15', open: 81.89, high: 82.50, low: 70.00, close: 74.43 },
      { time: '2019-04-16', open: 74.43, high: 84.00, low: 71.00, close: 80.01 },
      { time: '2019-04-17', open: 80.01, high: 99.50, low: 79.00, close: 96.63 },
      { time: '2019-04-18', open: 96.63, high: 98.00, low: 75.00, close: 76.64 },
      { time: '2019-04-19', open: 76.64, high: 86.00, low: 74.00, close: 81.89 },
      { time: '2019-04-20', open: 81.89, high: 83.00, low: 71.00, close: 74.43 },
      { time: '2019-04-21', open: 74.43, high: 79.00, low: 70.50, close: 77.12 },
      { time: '2019-04-22', open: 77.12, high: 88.00, low: 75.00, close: 85.34 },
      { time: '2019-04-23', open: 85.34, high: 91.00, low: 83.00, close: 89.76 },
      { time: '2019-04-24', open: 89.76, high: 95.00, low: 86.50, close: 92.10 },
      { time: '2019-04-25', open: 92.10, high: 94.00, low: 85.00, close: 87.45 },
      { time: '2019-04-26', open: 87.45, high: 90.00, low: 82.00, close: 84.20 },
      { time: '2019-04-27', open: 84.20, high: 87.50, low: 79.00, close: 82.60 },
      { time: '2019-04-28', open: 82.60, high: 86.00, low: 78.50, close: 80.90 },
      { time: '2019-04-29', open: 80.90, high: 85.00, low: 77.00, close: 83.45 },
      { time: '2019-04-30', open: 83.45, high: 92.00, low: 81.00, close: 90.12 },
      { time: '2019-05-01', open: 90.12, high: 96.00, low: 88.00, close: 93.75 },
      { time: '2019-05-02', open: 93.75, high: 98.00, low: 90.50, close: 95.30 },
      { time: '2019-05-03', open: 95.30, high: 102.00, low: 93.00, close: 99.80 },
      { time: '2019-05-04', open: 99.80, high: 104.00, low: 97.00, close: 101.50 },
      { time: '2019-05-05', open: 101.50, high: 105.00, low: 98.00, close: 97.25 },
      { time: '2019-05-06', open: 97.25, high: 100.00, low: 93.50, close: 95.60 },
      { time: '2019-05-07', open: 95.60, high: 99.00, low: 91.00, close: 93.20 },
      { time: '2019-05-08', open: 93.20, high: 97.50, low: 89.00, close: 96.40 },
      { time: '2019-05-09', open: 96.40, high: 101.00, low: 94.00, close: 98.75 },
      { time: '2019-05-10', open: 98.75, high: 103.00, low: 96.50, close: 100.30 },
      { time: '2019-05-11', open: 100.30, high: 105.50, low: 98.00, close: 103.80 },
      { time: '2019-05-12', open: 103.80, high: 108.00, low: 101.00, close: 106.25 },
      { time: '2019-05-13', open: 106.25, high: 109.00, low: 102.50, close: 104.10 },
      { time: '2019-05-14', open: 104.10, high: 107.00, low: 100.00, close: 102.55 },
      { time: '2019-05-15', open: 102.55, high: 106.50, low: 99.00, close: 105.90 },
      { time: '2019-05-16', open: 105.90, high: 111.00, low: 103.50, close: 109.40 },
      { time: '2019-05-17', open: 109.40, high: 114.00, low: 107.00, close: 112.75 },
      { time: '2019-05-18', open: 112.75, high: 116.00, low: 109.50, close: 110.20 },
      { time: '2019-05-19', open: 110.20, high: 113.00, low: 106.00, close: 108.60 },
      { time: '2019-05-20', open: 108.60, high: 112.50, low: 105.00, close: 111.30 },
      { time: '2019-05-21', open: 111.30, high: 115.00, low: 108.50, close: 113.90 },
      { time: '2019-05-22', open: 113.90, high: 118.00, low: 111.00, close: 116.45 },
      { time: '2019-05-23', open: 116.45, high: 120.00, low: 113.50, close: 114.80 },
      { time: '2019-05-24', open: 114.80, high: 118.50, low: 111.00, close: 117.20 },
      { time: '2019-05-25', open: 117.20, high: 121.00, low: 114.50, close: 119.75 },
      { time: '2019-05-26', open: 119.75, high: 123.00, low: 117.00, close: 121.40 },
      { time: '2019-05-27', open: 121.40, high: 125.50, low: 118.50, close: 118.90 },
      { time: '2019-05-28', open: 118.90, high: 122.00, low: 115.00, close: 120.35 },
      { time: '2019-05-29', open: 120.35, high: 124.00, low: 117.50, close: 122.80 },
      { time: '2019-05-30', open: 122.80, high: 127.00, low: 120.00, close: 125.15 },
    ]);

    chart.timeScale().fitContent();

    return () => {
      chart.remove();
    };
  }, [theme]);

  return <div ref={chartContainerRef} />;
};

export default Chart;