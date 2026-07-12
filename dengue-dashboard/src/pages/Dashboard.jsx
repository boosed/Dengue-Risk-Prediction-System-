import { useEffect, useState } from 'react';
import { fetchDistricts } from '../api/mockApi';

const riskColors = {
  High: "bg-red-100 text-red-700 border-red-300",
  Medium: "bg-amber-100 text-amber-700 border-amber-300",
  Low: "bg-emerald-100 text-emerald-700 border-emerald-300",
};

export default function Dashboard() {
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDistricts().then((data) => {
      setDistricts(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="p-6 text-gray-500">Loading risk data...</p>;

  const highRisk = districts.filter((d) => d.risk === "High");
  const totalCases = districts.reduce((sum, d) => sum + d.cases, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Dengue Risk Dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">High-risk districts</p>
          <p className="text-2xl font-semibold">{highRisk.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Total districts tracked</p>
          <p className="text-2xl font-semibold">{districts.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Total cases</p>
          <p className="text-2xl font-semibold">{totalCases.toLocaleString()}</p>
        </div>
      </div>

      {/* District list */}
      <div className="bg-white rounded-lg shadow divide-y">
        {districts.map((d) => (
          <div key={d.name} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium">{d.name}</p>
              <p className="text-sm text-gray-500">{d.cases.toLocaleString()} cases</p>
            </div>
            <span className={`text-sm px-3 py-1 rounded-full border ${riskColors[d.risk]}`}>
              {d.risk}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}