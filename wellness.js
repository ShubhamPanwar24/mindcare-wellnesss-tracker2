export function riskLevel(entries){
  if(!entries.length) return { label:'No data yet', tone:'neutral', score:0, message:'Start with a quick mood check-in.' };
  const recent = entries.slice(0,7);
  const averageMood = recent.reduce((sum,item)=>sum+Number(item.mood),0)/recent.length;
  const averageStress = recent.reduce((sum,item)=>sum+Number(item.stress),0)/recent.length;
  const lowMoodDays = recent.filter(item=>Number(item.mood)<=2).length;
  if(averageStress>=8 || lowMoodDays>=3 || averageMood<=2) return { label:'High pressure', tone:'bad', score:85, message:'Slow down today. Talk to a trusted person if this continues.' };
  if(averageStress>=6 || averageMood<=3) return { label:'Needs care', tone:'warn', score:58, message:'Add recovery breaks and reduce avoidable triggers.' };
  return { label:'Balanced', tone:'good', score:25, message:'You are maintaining a healthy rhythm. Keep checking in.' };
}
export function average(entries, key){ return entries.length ? (entries.reduce((sum,item)=>sum+Number(item[key]),0)/entries.length).toFixed(1) : '—'; }
export function streak(entries){ const dates = new Set(entries.map(item=>item.date)); let count=0; const cursor = new Date(); while(dates.has(cursor.toISOString().slice(0,10))){ count += 1; cursor.setDate(cursor.getDate()-1); } return count; }
export function suggestion(entry){
  if(!entry) return 'Complete today’s check-in to unlock personalized support.';
  if(Number(entry.stress)>=8) return 'High stress detected: do a 2-minute breathing reset, then study only one small topic block.';
  if(Number(entry.sleep)<6) return 'Sleep is low: choose lighter revision and protect bedtime tonight.';
  if(entry.trigger==='Mock test score') return 'Mock scores are diagnostics. Review 3 mistakes and convert them into tomorrow’s micro-goals.';
  if(entry.trigger==='Comparison') return 'Comparison trigger detected: compare today only with your yesterday. Write one improvement.';
  if(Number(entry.mood)>=4) return 'Good momentum: keep your plan realistic and add a short reward after study.';
  return 'Try a 25-minute focused session, then journal one worry and one next action.';
}
export function botReply(input, latestEntry){
  const text = input.toLowerCase();
  const crisisWords = ['suicide','self harm','self-harm','hurt myself','end my life','die','unsafe'];
  if(crisisWords.some(word=>text.includes(word))) return 'I’m really sorry you’re feeling this way. Your safety matters. Please contact a trusted adult immediately, call your local emergency number, or reach a qualified mental health professional now. If you are in immediate danger, seek emergency help right away.';
  if(text.includes('mock')||text.includes('score')||text.includes('marks')) return 'Mock tests are feedback, not final judgement. Pick 3 mistakes, revise those concepts, and schedule one short retest tomorrow.';
  if(text.includes('anxious')||text.includes('stress')||text.includes('panic')) return 'Try breathing in for 4, hold 2, breathe out 6. Then write one controllable action for the next 20 minutes.';
  if(text.includes('focus')||text.includes('distract')) return 'Use a tiny start: 10 minutes only, phone away, one topic, one notebook.';
  if(text.includes('compare')||text.includes('others')) return 'Comparison is painful. Your useful metric is: Did I do my next honest study block?';
  if(text.includes('sleep')||text.includes('tired')) return 'Keep tonight lighter: quick recall, no heavy new chapter, and a 30-minute no-screen wind-down.';
  if(text.includes('break')||text.includes('plan')) return 'Try 50-10 rhythm: 50 minutes focused study, 10 minutes walk/stretch/water.';
  if(latestEntry && Number(latestEntry.stress)>=8) return 'Your recent check-in shows high stress. Keep the next step very small: breathe, drink water, and complete one 15-minute revision block only.';
  return 'I hear you. Name the feeling, the trigger, and one next action.';
}
