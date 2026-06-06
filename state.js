export const KEYS = Object.freeze({ auth:'mc_auth_secure_v1', entries:'mc_entries_v1', plan:'mc_plan_v1', chat:'mc_chat_v1', prefs:'mc_prefs_v1' });
export const moodOptions = Object.freeze([['😄','Great',5],['🙂','Good',4],['😐','Okay',3],['😟','Low',2],['😣','Very stressed',1]]);
export const triggers = Object.freeze(['Syllabus backlog','Mock test score','Parent expectations','Comparison','Sleep issue','Result fear','Social media','Health','Time management','Other']);
export const exams = Object.freeze(['Board Exams','NEET','JEE','CUET','CAT','GATE','UPSC','Other']);
export const tips = Object.freeze(['One test cannot define your full potential.','Progress is built through small, repeatable actions.','You are allowed to rest and still be serious about your goal.','A difficult day is feedback, not failure.','Focus on the next right step, not the entire mountain.']);
export const supportCards = Object.freeze([['🌬️','2-minute reset','Breathe in for 4, hold for 2, breathe out for 6. Repeat 6 times.','Instant calm'],['🔥','Anti-burnout rule','After 50 minutes of study, take a 10-minute screen-free break.','Energy'],['🛡️','Self-doubt check','Write one thing you improved this week, even if small.','Confidence'],['🌙','Sleep protection','Stop heavy revision 30 minutes before sleep. Do light recall only.','Recovery']]);
export const quickPrompts = Object.freeze(['I feel anxious about my exam','I scored low in mock test','I cannot focus today','I feel compared with others','I need a study break plan']);
export function today(){ return new Date().toISOString().slice(0,10); }
export function uid(){ return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2); }
export function escapeHtml(value=''){ return String(value).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
export function loadJson(key, fallback){ try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; } }
export function saveJson(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
export async function secureHash(password, salt){
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2,'0')).join('');
}
export function createInitialState(){ return { auth:loadJson(KEYS.auth,{in:false,user:null,users:[]}), entries:loadJson(KEYS.entries,[]), plan:loadJson(KEYS.plan,{exam:'Board Exams',goal:'Stay consistent and calm',hours:6}), chat:loadJson(KEYS.chat,[{r:'bot',t:'Hi! I’m MindBot. I can help you reflect, calm down, and plan your next small study step. How are you feeling today?'}]), prefs:loadJson(KEYS.prefs,{dark:false,large:false,contrast:false,reduce:false}), tab:'checkin', mode:'login', err:'', q:'', form:{date:today(),mood:3,stress:5,sleep:7,trigger:'Syllabus backlog',note:'',gratitude:'',exam:'Board Exams'} }; }
export function persist(state){ saveJson(KEYS.auth,state.auth); saveJson(KEYS.entries,state.entries); saveJson(KEYS.plan,state.plan); saveJson(KEYS.chat,state.chat); saveJson(KEYS.prefs,state.prefs); }
