const fs = require('fs');
const filepath = 'app/diet-workout/page.tsx';
let code = fs.readFileSync(filepath, 'utf8');

// 1. Add states after analysisData
code = code.replace(
  'const [analysisData, setAnalysisData] = React.useState<any>(null);',
  'const [analysisData, setAnalysisData] = React.useState<any>(null);\n  const [mood, setMood] = React.useState<number>(3);\n  const [complianceStates, setComplianceStates] = React.useState<Record<number, boolean>>({});\n'
);

// 2. Remove static calorieData at the top (can leave it, but change defaultDietWorkout)
code = code.replace(
  'bioAgeTrend: "2 yrs",',
  'bioAgeTrend: "2 yrs",\n    weeklyCalories: [\n      { day: "MON", value: 1800, active: false, isFuture: false },\n      { day: "TUE", value: 2100, active: false, isFuture: false },\n      { day: "WED", value: 1900, active: false, isFuture: false },\n      { day: "THU", value: 2450, active: true, isFuture: false },\n      { day: "FRI", value: 400, active: false, isFuture: true },\n      { day: "SAT", value: 400, active: false, isFuture: true },\n      { day: "SUN", value: 400, active: false, isFuture: true }\n    ],'
);

// 3. Update the BarChart data source
code = code.replace(
  '<BarChart data={calorieData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>',
  '<BarChart data={dietWorkout.weeklyCalories || calorieData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>'
);

code = code.replace(
  '{calorieData.map((entry, index) => (',
  '{(dietWorkout.weeklyCalories || calorieData).map((entry: any, index: number) => ('
);

// 4. Update Energy and Mood Section
const moodSectionOld = \
                  <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">??</div>
                    <span className="text-[10px] font-bold text-gray-400">1</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">??</div>
                    <span className="text-[10px] font-bold text-gray-400">2</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 relative">
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-700 text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Today</div>
                    <div className="w-12 h-12 rounded-full bg-teal-50 border-2 border-teal-500 flex items-center justify-center text-2xl shadow-md z-10 scale-110">??</div>
                    <span className="text-[10px] font-black text-teal-600">3</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">??</div>
                    <span className="text-[10px] font-bold text-gray-400">4</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">??</div>
                    <span className="text-[10px] font-bold text-gray-400">5</span>
                  </div>
\;

const moodSectionNew = \
                  {[
                    { val: 1, icon: '??' },
                    { val: 2, icon: '??' },
                    { val: 3, icon: '??' },
                    { val: 4, icon: '??' },
                    { val: 5, icon: '??' },
                  ].map((item) => {
                    const isSelected = mood === item.val;
                    return (
                      <div key={item.val} onClick={() => setMood(item.val)} className="flex flex-col items-center gap-2 group cursor-pointer relative">
                        {isSelected && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal-700 text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Today</div>}
                        <div className={\\\ rounded-full flex items-center justify-center text-xl transition-all \\\\\\}>{item.icon}</div>
                        <span className={\\\	ext-[10px] \\\\\\}>{item.val}</span>
                      </div>
                    );
                  })}
\;
code = code.replace(moodSectionOld.trim(), moodSectionNew.trim());

// 5. Update compliance checkboxes to use state
const complianceOld = \
                  {dietWorkout.compliance.map((item: any, idx: number) => {
                    return (
                      <div key={idx} className="flex items-center gap-4 group cursor-pointer">
                        <button className="w-6 h-6 rounded-md border-2 border-gray-200 group-hover:border-teal-500 flex items-center justify-center transition-colors">
                          <div className="w-3.5 h-3.5 text-transparent group-active:text-teal-600">+</div>
                        </button>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-gray-900">{item.name}</h4>
                          <p className="text-xs text-gray-500">{item.target}</p>
                        </div>
                      </div>
                    );
                  })}
\;

const complianceNew = \
                  {dietWorkout.compliance.map((item: any, idx: number) => {
                    const isDone = complianceStates[idx];
                    let IconComp: any = Droplet; // default icons if lucide re-added later, fallback text
                    return (
                      <div key={idx} onClick={() => setComplianceStates(prev => ({...prev, [idx]: !prev[idx]}))} className="flex items-center gap-4 group cursor-pointer">
                        <button className={\\\w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors \\\\\\}>
                          {isDone ? <Check className="w-3.5 h-3.5 text-white" /> : <div className="w-3.5 h-3.5 text-transparent group-active:text-teal-600">+</div>}
                        </button>
                        <div className="flex-1">
                          <h4 className={\\\	ext-sm font-bold \\\\\\}>{item.name}</h4>
                          <p className="text-xs text-gray-500">{item.target}</p>
                        </div>
                      </div>
                    );
                  })}
\;
code = code.replace(complianceOld.trim(), complianceNew.trim());

fs.writeFileSync(filepath, code);
console.log('Done UI');
