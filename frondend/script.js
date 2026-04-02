const fs = require('fs');
const filepath = 'app/api/analyze-report/route.ts';
let code = fs.readFileSync(filepath, 'utf8');

code = code.replace(/Recommend meals directly/, 'Recommend traditional Indian meals directly');
code = code.replace(/Provide two meal names/, 'Provide two traditional Indian meal names');
code = code.replace(/"bioAgeTrend": "string",/, '"bioAgeTrend": "string",\n    "weeklyCalories": [{ "day": "string", "value": 0, "active": true, "isFuture": true }],');

fs.writeFileSync(filepath, code);
console.log('Done route.ts');
