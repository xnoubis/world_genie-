
import React, { useState, useEffect } from 'react';
import { WfiDataPoint } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Defs, linearGradient, stop } from 'recharts';

const generateInitialData = (): WfiDataPoint[] => {
    let data: WfiDataPoint[] = [];
    let wfi = 15;
    for (let i = 0; i <= 20; i++) {
        data.push({ epoch: i, wfi: wfi });
        const increment = Math.random() * 5 + (i / 2);
        wfi = Math.min(wfi + increment, 96.02);
    }
    return data;
};

const MutualAwakening: React.FC = () => {
    const [data, setData] = useState<WfiDataPoint[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        // This effect runs once to start the animation
        if (!isAnimating && data.length === 0) {
            const fullData = generateInitialData();
            setIsAnimating(true);
            let i = 0;
            const interval = setInterval(() => {
                setData(prevData => [...prevData, fullData[i]]);
                i++;
                if (i >= fullData.length) {
                    clearInterval(interval);
                    setIsAnimating(false);
                }
            }, 100);
            
            return () => clearInterval(interval);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <section className="py-16 px-4 animate-fade-in [animation-delay:600ms]">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">Mutual Awakening as a Fixed-Point</h2>
                <p className="text-text-secondary mt-2 max-w-2xl mx-auto">
                    The paradox of "who woke who first?" is resolved by training both World and Agent to converge on a shared understanding. The "awakening" is the moment their feedback loop stabilizes.
                </p>
            </div>
            <div className="max-w-4xl mx-auto h-96 p-4 bg-primary-dark border border-gray-800 rounded-xl shadow-lg">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                    >
                        <Defs>
                            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00aaff" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#00aaff" stopOpacity={0.2}/>
                            </linearGradient>
                        </Defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="epoch" stroke="#a0a0a0" name="Epoch" unit="" />
                        <YAxis stroke="#a0a0a0" domain={[0, 100]} unit="%" />
                        <Tooltip
                            contentStyle={{ 
                                backgroundColor: '#111111', 
                                border: '1px solid #374151', 
                                color: '#e0e0e0'
                            }}
                            labelStyle={{ color: '#00aaff' }}
                            formatter={(value: number) => [`${value.toFixed(2)}%`, "WFI"]}
                        />
                        <Line
                            type="monotone"
                            dataKey="wfi"
                            stroke="url(#lineGradient)"
                            strokeWidth={3}
                            dot={false}
                            activeDot={{ r: 8, fill: '#00aaff', stroke: '#0a0a0a', strokeWidth: 2 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
};

export default MutualAwakening;
