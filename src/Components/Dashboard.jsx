import React, { useState, useEffect } from 'react';
import Chart from 'react-apexcharts';
import { motion } from "framer-motion";
import {NavLink} from 'react-router-dom';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { 
  LayoutDashboard, Wallet, ArrowUpRight, Search, Bell, Plus, Activity, Zap 
} from 'lucide-react';

const Dashboard = () => {
  // --- LIVE STATE ---
  const [candleData1, setCandleData1] = useState([
    { x: new Date(2024, 0, 1), y: [160, 165, 158, 162] },
    { x: new Date(2024, 0, 2), y: [162, 168, 161, 166] },
    { x: new Date(2024, 0, 3), y: [166, 167, 163, 164] },
    { x: new Date(2024, 0, 4), y: [164, 172, 164, 170] }
  ]);

  const [candleData2, setCandleData2] = useState([
    { x: new Date(2024, 0, 1), y: [310, 315, 308, 312] },
    { x: new Date(2024, 0, 2), y: [312, 318, 311, 316] },
    { x: new Date(2024, 0, 3), y: [316, 317, 313, 314] },
    { x: new Date(2024, 0, 4), y: [314, 322, 314, 320] }
  ]);

  const [allocation, setAllocation] = useState([
    { name: 'Tech', value: 45, color: '#4f46e5' },
    { name: 'Energy', value: 25, color: '#10b981' },
    { name: 'Crypto', value: 20, color: '#f59e0b' },
    { name: 'Cash', value: 10, color: '#94a3b8' },
  ]);

  const [lineGraph, setLineGraph] = useState([
    { time: '09:00', price: 150 }, { time: '10:00', price: 155 },
    { time: '11:00', price: 152 }, { time: '12:00', price: 158 },
    { time: '13:00', price: 160 }, { time: '14:00', price: 157 },
  ]);

  // --- LIVE SIMULATION LOGIC ---
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate Price Fluctuation for the Line Graph
      setLineGraph(prev => {
        const lastPrice = prev[prev.length - 1].price;
        const nextPrice = lastPrice + (Math.random() * 4 - 2);
        return [...prev.slice(1), { time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), price: parseFloat(nextPrice.toFixed(2)) }];
      });

      // Simulate minor shifts in Pie Chart (re-balancing)
      setAllocation(prev => prev.map(item => ({
        ...item,
        value: Math.max(5, item.value + (Math.random() * 2 - 1))
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // --- CHART CONFIGURATIONS ---
  const getCandleOptions = (title) => ({
    chart: { type: 'candlestick', toolbar: { show: false }, background: 'transparent' },
    title: { text: title, style: { fontSize: '14px', fontWeight: 'bold', color: '#1e293b' } },
    xaxis: { type: 'datetime', labels: { style: { colors: '#64748b' } } },
    yaxis: { labels: { style: { colors: '#64748b' } } },
    grid: { borderColor: '#f1f5f9' },
    plotOptions: { candlestick: { colors: { upward: '#10b981', downward: '#ef4444' } } }
  });

  const text = "Market Live Dashboard";
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar - Desktop Only */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden xl:flex flex-col sticky top-0 h-screen p-6">
        <div className="flex items-center gap-2 mb-10">
          <div className="bg-indigo-600 p-1.5 rounded-lg text-white"><Zap size={20}/></div>
          <span className="text-xl font-bold">STX<span className="text-indigo-600">LIVE</span></span>
        </div>


        {/* <nav className="space-y-4">
          <div className="flex items-center gap-3 text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl font-bold cursor-pointer">
            <LayoutDashboard size={20}/> Overview
          </div>
          <div className="flex items-center gap-3 text-slate-500 px-4 py-2 hover:bg-slate-50 rounded-xl transition cursor-pointer">
            <Wallet size={20}/> Portfolio
          </div>
        </nav> */}

       

<nav className="space-y-4">

  {/* Overview */}
  <div className="flex items-center gap-3 text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl font-bold cursor-pointer">
    <LayoutDashboard size={20}/> 
    Overview
  </div>

  {/* Portfolio */}
  <NavLink 
  to="/portfolio"
  className={({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-xl transition ${
      isActive ? "bg-indigo-50 text-indigo-600 font-semibold" : "text-slate-500 hover:bg-slate-50"
    }`
  }
>
  <Wallet size={20}/> 
  Portfolio
</NavLink>

    {/* 💰 Wallet */}
  <NavLink
  to="/wallet"
  className="flex items-center gap-3 text-slate-500 px-4 py-2 hover:bg-slate-50 rounded-xl transition"
>
  <Wallet size={20}/> 
  Wallet
</NavLink>

</nav>

  




      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8">
        <header className="flex flex-col items-center justify-center text-center mb-8 gap-2 w-full">
  
  <div className="text-2xl sm:text-xl md:text-2xl lg:text-3xl">


    {/* <h1 className="text-2xl md:text-3xl font-semibold text-gray-700">
      Market Live Dashboard
    </h1> */}
    {text.split("").map((char, i) => (
  <motion.span
    key={i}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: i * 0.05 }}
    className="inline-block"
  >
    {char}
  </motion.span>
))}



    <p className="text-slate-500 text-sm md:text-base">
      Real-time trading data and performance.
    </p>
  </div>

</header>

        {/* 1st Row: Candlestick Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <Chart options={getCandleOptions("NVDA / NASDAQ")} series={[{ data: candleData1 }]} type="candlestick" height={280} />
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <Chart options={getCandleOptions("AAPL / NASDAQ")} series={[{ data: candleData2 }]} type="candlestick" height={280} />
          </div>
        </div>

        {/* 2nd Row: Line Graph & Pie Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Growth Area Chart */}
          <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold mb-6 flex items-center gap-2">
              <Activity size={18} className="text-indigo-600"/> Portfolio Live Growth
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={lineGraph}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis hide domain={['auto', 'auto']} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                  <Area type="monotone" dataKey="price" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Allocation Pie */}
          <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold mb-6">Sector Allocation</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={allocation} innerRadius={60} outerRadius={80} dataKey="value" stroke="none" paddingAngle={5}>
                    {allocation.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {allocation.map(item => (
                <div key={item.name} className="flex flex-col p-2 bg-slate-50 rounded-xl">
                  <span className="text-[10px] uppercase font-bold text-slate-400">{item.name}</span>
                  <span className="font-bold text-sm">{Math.round(item.value)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;