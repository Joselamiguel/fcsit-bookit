/* ---------- data ---------- */
const AREAS_LIST = ['Student Lounge','Open Study Area (Block B)','Open Study Area (Block A)','Faculty Cafe'];
const FREE_TIMES = ['Morning (8–12)','Afternoon (12–4)','Evening (4–8)','Weekends'];
const DAYS_LIST = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const S = {
  user:null, route:'', flow:{}, tab:'upcoming', adminFilter:'all', logQ:'', editProfile:false, refN:1043,
  sideOpen: false,
  reportCooldowns:{},
  users:[
    {id:'u1',role:'student',name:'Siti Aisyah binti Rahman',matric:'U2100123',email:'student@siswa.um.edu.my',password:'bookit123',area:'Open Study Area',free:['Afternoon (12–4)','Evening (4–8)']},
    {id:'u2',role:'student',name:'Lim Wei Jie',matric:'U2100456',email:'weijie@siswa.um.edu.my',password:'x',area:'Student Lounge',free:['Morning (8–12)']},
    {id:'u3',role:'student',name:'Arjun Nair',matric:'U2100789',email:'arjun@siswa.um.edu.my',password:'x',area:'Faculty Cafe',free:['Afternoon (12–4)']},
    {id:'u4',role:'student',name:'Nur Hidayah',matric:'U2101011',email:'hidayah@siswa.um.edu.my',password:'x',area:'Level 3 Foyer',free:['Evening (4–8)','Weekends']},
    {id:'a1',role:'admin',name:'Faculty Facilities Office',email:'admin@fsktm.um.edu.my',matric:'ADMIN',password:'admin123'},
  ],
  rooms:[
    {id:'r1',name:'Discussion Pod A',type:'Discussion Pod',level:2,block:'B',seats:4,features:'Whiteboard · Display',active:true},
    {id:'r2',name:'Discussion Pod B',type:'Discussion Pod',level:2,block:'B',seats:4,features:'Whiteboard',active:true},
    {id:'r3',name:'Discussion Pod C',type:'Discussion Pod',level:1,block:'A',seats:6,features:'Display · Power outlets',active:true},
    {id:'r4',name:'Discussion Pod D',type:'Discussion Pod',level:1,block:'A',seats:4,features:'Whiteboard',active:true},
    {id:'r5',name:'Meeting Room 1',type:'Meeting Room',level:3,block:'B',seats:10,features:'Projector · Video call',active:true},
    {id:'r6',name:'Meeting Room 2',type:'Meeting Room',level:3,block:'B',seats:8,features:'Projector · Whiteboard',active:true},
  ],
  areas: [
    { id: 'a1', name: 'Student Lounge', loc: 'Block B · Level 1', cap: 60, rule: 'lounge', basePct: 55, live: null },
    { id: 'a2', name: 'Open Study Area (Block B)', loc: 'Block B · Ground floor (Near DK1, DK2, Makmal 3–6)', cap: 80, rule: 'block_b_study', basePct: 25, live: null },
    { id: 'a3', name: 'Open Study Area (Block A)', loc: 'Block A · Ground floor', cap: 50, rule: 'block_a_study', basePct: 22, live: null },
    { id: 'a4', name: 'Faculty Cafe', loc: 'Block B · Ground floor', cap: 100, rule: 'cafe', basePct: 25, live: null }
  ],
  bookings:[], logs:[],

  crowdConfig: {
    breakfastStart: 7.5,  // 7:30 AM
    breakfastEnd: 10.0,   // 10:00 AM
    lunchStart: 12.0,     // 12:00 PM
    lunchEnd: 14.5,       // 2:30 PM
    nightStart: 19.0,     // 7:00 PM
    nightEnd: 6.0,        // 6:00 AM
    transitionMins: 30,   // +/- 30 mins before class starts & after class ends
    simDay: null,         // null = real current day; 'Monday'..'Friday' = demo preview day
    simHour: null         // null = real current clock; number (0-23.5) = demo preview hour
  },

  timetables: [
    {
      id: 'tt_dk1',
      venue: 'Dewan Kuliah 1 (DK1)',
      block: 'B',
      updatedAt: now() - 2 * DAY,
      lessons: [
        { id: 'l1', day: 'Monday', start: 9, end: 11, course: 'WIA2001 Database', students: 120 },
        { id: 'l2', day: 'Monday', start: 14, end: 16, course: 'WIA2006 Systems Analysis', students: 115 },
        { id: 'l3', day: 'Tuesday', start: 10, end: 12, course: 'WIA1002 Data Structures', students: 130 },
        { id: 'l4', day: 'Wednesday', start: 9, end: 11, course: 'WIA2007 Mobile App Dev', students: 110 },
        { id: 'l5', day: 'Thursday', start: 11, end: 13, course: 'WIA1005 Computer Networks', students: 125 },
        { id: 'l6', day: 'Friday', start: 9, end: 11, course: 'WIX2002 Project Management', students: 100 }
      ]
    },
    {
      id: 'tt_dk2',
      venue: 'Dewan Kuliah 2 (DK2)',
      block: 'B',
      updatedAt: now() - 2 * DAY,
      lessons: [
        { id: 'l7', day: 'Monday', start: 11, end: 13, course: 'WIA1006 Machine Learning', students: 110 },
        { id: 'l8', day: 'Tuesday', start: 14, end: 16, course: 'GIG1012 Falsafah', students: 140 },
        { id: 'l9', day: 'Wednesday', start: 11, end: 13, course: 'WIA2001 Database', students: 105 },
        { id: 'l10', day: 'Thursday', start: 9, end: 11, course: 'Discrete Mathematics', students: 120 },
        { id: 'l11', day: 'Friday', start: 10, end: 12, course: 'Probability & Statistics', students: 95 }
      ]
    },
    {
      id: 'tt_mm3',
      venue: 'Makmal Mikro 3',
      block: 'B',
      updatedAt: now() - DAY,
      lessons: [
        { id: 'l12', day: 'Monday', start: 10, end: 12, course: 'WIA2001 Lab', students: 40 },
        { id: 'l13', day: 'Tuesday', start: 15, end: 17, course: 'WIA2007 Lab', students: 38 },
        { id: 'l14', day: 'Thursday', start: 14, end: 16, course: 'WIA1002 Lab', students: 40 }
      ]
    },
    {
      id: 'tt_mm4',
      venue: 'Makmal Mikro 4',
      block: 'B',
      updatedAt: now() - DAY,
      lessons: [
        { id: 'l15', day: 'Monday', start: 14, end: 16, course: 'WIA1006 Lab', students: 40 },
        { id: 'l16', day: 'Wednesday', start: 14, end: 16, course: 'WIA2006 Lab', students: 36 },
        { id: 'l17', day: 'Friday', start: 10, end: 12, course: 'Multimedia Lab', students: 35 }
      ]
    },
    {
      id: 'tt_mm5',
      venue: 'Makmal Mikro 5',
      block: 'B',
      updatedAt: now() - DAY,
      lessons: [
        { id: 'l18', day: 'Tuesday', start: 9, end: 11, course: 'Computer Architecture Lab', students: 35 },
        { id: 'l19', day: 'Thursday', start: 10, end: 12, course: 'Networking Lab', students: 35 }
      ]
    },
    {
      id: 'tt_mm6',
      venue: 'Makmal Mikro 6',
      block: 'B',
      updatedAt: now() - DAY,
      lessons: [
        { id: 'l20', day: 'Wednesday', start: 9, end: 11, course: 'Programming Lab', students: 35 },
        { id: 'l21', day: 'Thursday', start: 16, end: 18, course: 'Software Engineering Lab', students: 35 }
      ]
    }
  ],

  events: [
    { id: 'ev1', name: 'UM Hackathon', areaId: 'a1', start: 19, end: 23, extraPct: 45 }
  ],
};
const room = id => S.rooms.find(r => r.id === id);
const userById = id => S.users.find(u => u.id === id);
const log = (actor, action, ref, t=now()) => S.logs.unshift({t, actor, action, ref});

function mkBooking(userId, roomId, start, end, status, extra={}) {
  const b = {ref:'FCSIT-RB-'+(S.refN++), userId, roomId, start, end, attendees:extra.att||room(roomId).seats, purpose:extra.purpose||'Group assignment discussion', status, created:extra.created||start-2*DAY, zone:extra.zone||null};
  S.bookings.push(b); return b;
}
(function seed(){
  const t = now(), D = d => t + d*DAY;
  // current student: one starting right now (check-in window open), one upcoming, plus history
  const s0 = Math.floor((t - 4*M)/(5*M))*5*M;
  const b1 = mkBooking('u1','r1', s0, s0+2*H, 'confirmed', {att:4, created:t-DAY});
  const b2 = mkBooking('u1','r5', at(D(3),10), at(D(3),12), 'confirmed', {att:8, purpose:'FYP supervisor meeting', created:t-3*H});
  const b3 = mkBooking('u1','r4', at(D(-2),15), at(D(-2),16), 'completed', {att:4});
  const b4 = mkBooking('u1','r2', at(D(-5),9), at(D(-5),11), 'auto-cancelled', {att:3});
  const b5 = mkBooking('u1','r3', at(D(-7),13), at(D(-7),14), 'cancelled', {att:5});
  // other students
  const o = [
    ['u2','r2',0,9,2],['u3','r6',0,14,2],['u4','r3',0,16,1],['u2','r5',1,11,2],['u3','r1',1,9,1],['u4','r2',2,15,2],
    ['u2','r6',-1,10,2],['u3','r4',-1,13,1],['u4','r1',-3,16,2],['u2','r3',-4,11,1],
  ];
  o.forEach(([u,r,d,h,len]) => {
    const st = at(D(d),h), en = st+len*H;
    const status = en < t ? 'completed' : st > t ? 'confirmed' : 'checked-in';
    mkBooking(u,r,st,en,status,{att:Math.min(room(r).seats,3+len)});
  });
  S.bookings.find(b=>b.userId==='u3'&&b.roomId==='r4').status='auto-cancelled';
  // logs
  [...S.bookings].sort((a,b)=>a.created-b.created).forEach(b=>{
    const n = userById(b.userId).name.split(' ')[0];
    log(n, `Booked ${room(b.roomId).name}`, b.ref, b.created);
    if (b.status==='completed'||b.status==='checked-in') log(n, `Checked in to ${room(b.roomId).name}`, b.ref, b.start+5*M);
    if (b.status==='completed') log('System', `Session completed · ${room(b.roomId).name}`, b.ref, b.end);
    if (b.status==='cancelled') log(n, `Cancelled ${room(b.roomId).name}`, b.ref, b.start-DAY);
    if (b.status==='auto-cancelled') log('System', `Auto-cancelled (no check-in within 15 min)`, b.ref, b.start+15*M);
  });
  S.logs = S.logs.filter(l=>l.t<=t).sort((a,b)=>b.t-a.t);
})();

/* ---------- derived ---------- */
const level = p => p < 40 ? 'quiet' : p <= 70 ? 'moderate' : 'busy';
const LV = {quiet:'Quiet',moderate:'Moderate',busy:'Busy',empty:'Empty',packed:'Packed'};
const liveActive = a => a.live && a.live.exp > now();
const REPORT_CD = 10 * M; // 10-minute cooldown per student per area
function reportWait(areaId) {
  if (!S.user) return 0;
  const last = S.reportCooldowns[`${S.user.id}_${areaId}`] || 0;
  return Math.max(0, REPORT_CD - (now() - last));
}
const areaPct = a => calcAreaPrediction(a).pct;
const ACTIVE = ['confirmed','checked-in'];
function slotTaken(roomId, day, h) {
  const s = at(day,h), e = s+H;
  if (S.bookings.some(b => b.roomId===roomId && ACTIVE.concat('completed').includes(b.status) && b.start < e && b.end > s)) return true;
  const n = +roomId.replace(/\D/g,'') || 1, dd = new Date(day).getDate();
  return ((n*7 + dd*3 + h*5) % 6) === 0;  // background demand from other students
}
const slotPast = (day,h) => at(day,h) + 30*M < now() && isToday(day) || dayStart(day) < dayStart(now());
const freeSlots = (roomId, day) => { let c=0; for(let h=OPEN;h<CLOSE;h++) if(!slotTaken(roomId,day,h)&&!slotPast(day,h)) c++; return c; };
const myBookings = () => S.bookings.filter(b => b.userId === S.user.id);
const activeSession = () => myBookings().find(b => b.status==='checked-in' && b.end > now());
const nextBooking = () => myBookings().filter(b=>b.status==='confirmed').sort((a,b)=>a.start-b.start)[0];
const canCheckIn = b => b.status==='confirmed' && now() >= b.start - 15*M && now() <= b.start + 15*M;
const STATUS = {'confirmed':'Confirmed','checked-in':'Checked In','completed':'Completed','cancelled':'Cancelled','auto-cancelled':'Auto-Cancelled'};
const pill = s => `<span class="pill st-${s}"><i></i>${STATUS[s]}</span>`;
const eligibleOnSite = () => S.bookings.filter(b=>b.status==='checked-in').length + 4; // checked-in students + recent on-site check-ins

/* status engine: anti-ghost-booking + session completion */
function applyRules() {
  let changed = false; const t = now();
  S.bookings.forEach(b => {
    if (b.status==='confirmed' && t > b.start + 15*M) { b.status='auto-cancelled'; log('System','Auto-cancelled (no check-in within 15 min)',b.ref); changed=true;
      if (S.user && b.userId===S.user.id) toast(`${room(b.roomId).name} was auto-cancelled — no check-in within 15 minutes.`); }
    if (b.status==='checked-in' && t >= b.end) { b.status='completed'; log('System',`Session completed · ${room(b.roomId).name}`,b.ref); changed=true; }
  });
  S.areas.forEach(a => { if (a.live && a.live.exp <= t) { a.live = null; changed = true; } });
  return changed;
}

function getEvalDay() {
  if (S.crowdConfig.simDay) return S.crowdConfig.simDay;
  return new Date(now()).toLocaleDateString('en-US', { weekday: 'long' });
}

function getEvalHour() {
  if (S.crowdConfig.simHour !== null && S.crowdConfig.simHour !== '') return Number(S.crowdConfig.simHour);
  const d = new Date(now());
  return d.getHours() + d.getMinutes() / 60;
}

// Flatten all lessons scheduled for the evaluated day (Monday - Friday)
function getDayLessons(dayName) {
  const list = [];
  S.timetables.forEach(roomTt => {
    (roomTt.lessons || []).forEach(l => {
      if (l.day === dayName) list.push({ ...l, venue: roomTt.venue, block: roomTt.block });
    });
  });
  return list;
}

function calcAreaPrediction(a) {
  const cfg = S.crowdConfig;
  const h = getEvalHour();
  const dayName = getEvalDay();
  const isNight = (h >= cfg.nightStart || h < cfg.nightEnd);
  const transH = cfg.transitionMins / 60;
  const dayLessons = getDayLessons(dayName);

  // Check active special events on this area
  const activeEv = S.events.find(ev => ev.areaId === a.id && h >= ev.start && h < ev.end);

  // Night rule: 7:00 PM to 6:00 AM is Quiet unless an event is happening
  if (isNight && !activeEv) {
    return { pct: 12, reason: `Night hours (7 PM – 6 AM) · No active events` };
  }

  let pct = Number(a.basePct) || 20;
  let reasons = [];

  const activeRooms = S.bookings.filter(b => b.status === 'checked-in' || (b.status === 'confirmed' && b.start <= now() && b.end > now())).length;

  if (a.rule === 'lounge') {
    if (!dayLessons.length) {
      pct = Math.max(15, a.basePct - 25);
      reasons.push(`${dayName} · No scheduled classes`);
    } else {
      const activeClasses = dayLessons.filter(l => h >= l.start && h < l.end);
      const totalStudents = dayLessons.reduce((sum, l) => sum + Number(l.students), 0) || 1;
      const inClassRatio = activeClasses.reduce((sum, l) => sum + Number(l.students), 0) / totalStudents;
      pct = Math.round(a.basePct + (1 - inClassRatio) * 32 + activeRooms * 3);
      reasons.push(inClassRatio < 0.4 ? `${dayName} · Peak gap between classes` : `${dayName} · Moderate class session gap`);
    }
  }

  else if (a.rule === 'block_b_study') {
    const nearTransition = dayLessons.filter(l =>
      (h >= l.start - transH && h <= l.start + 0.15) ||
      (h >= l.end - 0.15 && h <= l.end + transH)
    );
    if (nearTransition.length) {
      const venues = [...new Set(nearTransition.map(l => l.venue))];
      const surge = nearTransition.reduce((sum, l) => sum + Math.round(Number(l.students) * 0.25), 0);
      pct = Math.min(96, a.basePct + surge + activeRooms * 2);
      reasons.push(`${dayName} · Class surge (${venues.join(', ')})`);
    } else {
      pct = a.basePct + activeRooms * 2;
      reasons.push(`${dayName} · Classes in session / normal flow`);
    }
  }

  else if (a.rule === 'block_a_study') {
    const isGap = dayLessons.length > 0 && !dayLessons.some(l => h >= l.start && h < l.end);
    pct = Math.min(62, Math.max(18, a.basePct + (isGap ? 22 : 5) + activeRooms * 2));
    reasons.push(isGap ? `${dayName} · Between-class gap` : `${dayName} · Quiet study period`);
  }

  else if (a.rule === 'cafe') {
    if (h >= cfg.breakfastStart && h <= cfg.breakfastEnd) {
      pct = 84;
      reasons.push('Breakfast peak hours');
    } else if (h >= cfg.lunchStart && h <= cfg.lunchEnd) {
      pct = 92;
      reasons.push('Lunch peak hours');
    } else {
      pct = a.basePct + activeRooms * 2;
      reasons.push('Off-peak dining hours');
    }
  }

  if (activeEv) {
    pct = Math.min(98, pct + Number(activeEv.extraPct));
    reasons.push(`Event: ${activeEv.name}`);
  }

  return { pct: Math.min(100, Math.max(5, Math.round(pct))), reason: reasons.join(' · ') };
}
