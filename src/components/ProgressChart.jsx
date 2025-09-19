import React from 'react';

const ProgressChart = ({ workouts, timeframe }) => {
  // Generate chart data based on timeframe
  const generateChartData = () => {
    const now = new Date();
    const data = [];
    
    if (timeframe === 'week') {
      // Last 7 days
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dayWorkouts = workouts.filter(w => {
          const workoutDate = new Date(w.completedAt);
          return workoutDate.toDateString() === date.toDateString();
        }).length;
        
        data.push({
          label: date.toLocaleDateString('en', { weekday: 'short' }),
          value: dayWorkouts,
          date: date.toDateString()
        });
      }
    } else if (timeframe === 'month') {
      // Last 4 weeks
      for (let i = 3; i >= 0; i--) {
        const startDate = new Date(now);
        startDate.setDate(startDate.getDate() - (i + 1) * 7);
        const endDate = new Date(now);
        endDate.setDate(endDate.getDate() - i * 7);
        
        const weekWorkouts = workouts.filter(w => {
          const workoutDate = new Date(w.completedAt);
          return workoutDate >= startDate && workoutDate < endDate;
        }).length;
        
        data.push({
          label: `Week ${4 - i}`,
          value: weekWorkouts,
          date: startDate.toDateString()
        });
      }
    } else {
      // Last 12 months
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthWorkouts = workouts.filter(w => {
          const workoutDate = new Date(w.completedAt);
          return workoutDate.getMonth() === date.getMonth() && 
                 workoutDate.getFullYear() === date.getFullYear();
        }).length;
        
        data.push({
          label: date.toLocaleDateString('en', { month: 'short' }),
          value: monthWorkouts,
          date: date.toDateString()
        });
      }
    }
    
    return data;
  };

  const chartData = generateChartData();
  const maxValue = Math.max(...chartData.map(d => d.value), 1);

  return (
    <div className="space-y-md">
      {/* Chart */}
      <div className="flex items-end justify-between h-32 gap-1">
        {chartData.map((item, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-sm">
            <div className="flex-1 flex items-end">
              <div
                className="w-full bg-accent rounded-t transition-all duration-300"
                style={{
                  height: `${(item.value / maxValue) * 100}%`,
                  minHeight: item.value > 0 ? '8px' : '2px',
                  backgroundColor: item.value > 0 ? 'var(--accent)' : 'var(--surface)'
                }}
              />
            </div>
            <span className="text-xs text-text-secondary">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="text-center">
        <p className="text-sm text-text-secondary">
          Total workouts in selected period: {chartData.reduce((sum, item) => sum + item.value, 0)}
        </p>
      </div>
    </div>
  );
};

export default ProgressChart;