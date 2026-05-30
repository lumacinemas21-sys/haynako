import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const RateContext = createContext(null);

export function RateProvider({ children }) {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/resource-rates')
      .then(res => {
        // Reshape flat array into { vm: { cores: 8.50, ... }, ... }
        const shaped = {};
        res.data.forEach(({ resource_type, hardware_metric, cost_per_unit }) => {
          if (!shaped[resource_type]) shaped[resource_type] = {};
          shaped[resource_type][hardware_metric] = parseFloat(cost_per_unit);
        });
        setRates(shaped);
      })
      .finally(() => setLoading(false));
  }, []);

  const computeCost = (node) => {
    const base = rates[node.type]?.base ?? 0;
    const perCore = rates[node.type]?.core ?? 0;
    const perGb = rates[node.type]?.ram_gb ?? 0;
    return parseFloat((base + node.sliderA * perCore + node.sliderB * perGb).toFixed(2));
  };

  return (
    <RateContext.Provider value={{ rates, loading, computeCost }}>
      {children}
    </RateContext.Provider>
  );
}

export const useRates = () => useContext(RateContext);
