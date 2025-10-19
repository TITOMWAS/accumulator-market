import React from 'react';
import { SmartChart } from '@deriv/smartcharts';

function SmartChartWrapper({ symbol }) {
  return (
    <div style={{ height: 500, width: '100%' }}>
      <SmartChart
        symbol={symbol}
        chartType="mountain"
        granularity={60}
        startEpoch={Math.floor(Date.now() / 1000) - 86400}
        endEpoch={Math.floor(Date.now() / 1000)}
        enabledNavigationWidget={true}
        enabledChartFooter={true}
        enabledChartTypeWidget={true}
        enabledTimeperiodWidget={true}
      />
    </div>
  );
}

export default SmartChartWrapper; 