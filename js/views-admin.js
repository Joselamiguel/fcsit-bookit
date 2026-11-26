/* =========================================================
   ADMIN VIEWS
   ========================================================= */
const ANAV = [['admin','Dashboard',I.grid],['admin-users','Manage Users',I.users],['admin-rooms','Manage Rooms',I.door],['admin-bookings','Manage Bookings',I.book],['admin-logs','Reservation Logs',I.log],['admin-areas','Manage Common Areas',I.bars.replace('<svg','<svg width="20" height="20"')]];
function ashell(route, title, sub, body, action='') {
  const nav = ANAV.map(([id,l,ic])=>`<a href="#${id}" class="${route===id?'on':''}">${ic}${l}</a>`).join('');
  return `<div class="admin">
    <aside class="side"><div class="brand"><b>F</b><div>FCSIT BookIt<small>Administrator</small></div></div>${nav}
      <a href="#" class="out" data-act="logout">${I.out}Log out</a></aside>
    <div style="min-width:0">
      <div class="atop"><div class="brand"><span>FCSIT BookIt · Admin</span><a href="#" data-act="logout" style="color:#fff;font:600 13px Inter">Log out</a></div><nav>${ANAV.map(([id,l])=>`<a href="#${id}" class="${route===id?'on':''}">${l}</a>`).join('')}</nav></div>
      <div class="amain"><div class="ah"><div><h1>${title}</h1><p>${sub}</p></div>${action}</div>${body}</div>
    </div></div>`;
}
const studentName = id => esc(userById(id)?.name || '—');

function vAdmin() {
  const t = now(), B = S.bookings;
  const upcoming = B.filter(b=>b.status==='confirmed'&&b.start>t).length;
  const today = B.filter(b=>isToday(b.start)&&ACTIVE.concat('completed').includes(b.status)).length;
  const counts = Object.keys(STATUS).map(s=>[s,B.filter(b=>b.status===s).length]);
  return ashell('admin','Admin Dashboard',`Faculty facilities overview · ${fD(t)}`, `
    <div class="stats">
      <div class="stat hero"><small>Total Discussion Rooms</small><b>${S.rooms.filter(r=>r.active).length}</b><small>${S.rooms.filter(r=>!r.active).length} inactive</small></div>
      <div class="stat"><small>Total Reservations</small><b>${B.length}</b><small class="hint">all time</small></div>
      <div class="stat"><small>Upcoming Reservations</small><b>${upcoming}</b><small class="hint">confirmed, not started</small></div>
      <div class="stat"><small>Rooms in use today</small><b>${today}</b><small class="hint">${B.filter(b=>b.status==='checked-in').length} checked in now</small></div>
    </div>
    <div class="qnav">${ANAV.slice(1).map(([id,l,ic])=>`<a href="#${id}">${ic}${l}</a>`).join('')}</div>
    <div class="grid2" style="grid-template-columns:1.4fr 1fr">
      <div class="panel"><div class="row between"><h3>Recent Booking Activities</h3><a href="#admin-logs" style="font-weight:600;font-size:13px">View all logs</a></div>
        ${S.logs.slice(0,7).map(l=>`<div class="act"><span class="dot">${l.actor==='System'?I.clock.replace('22','18').replace('22','18'):I.book.replace('20','18').replace('20','18')}</span><div><b>${esc(l.actor)}</b> · ${esc(l.action)}<div class="hint">${l.ref} · ${ago(l.t)}</div></div></div>`).join('')}
      </div>
      <div class="panel"><h3>Bookings by status</h3>
        ${counts.map(([s,n])=>`<div class="row between" style="padding:8px 0">${pill(s)}<b>${n}</b></div><div style="height:6px;background:#F1F2F5;border-radius:6px;overflow:hidden"><div class="st-${s}" style="height:100%;width:${n/B.length*100}%;background:currentColor"></div></div>`).join('')}
      </div>
    </div>
  `);
}

function vAdminRooms() {
  return ashell('admin-rooms','Manage Rooms','Add, edit or remove discussion rooms and check availability.', `
    <div class="panel tw"><table>
      <thead><tr><th>Room</th><th>Type</th><th>Location</th><th>Seats</th><th>Facilities</th><th>Today's availability</th><th>Status</th><th></th></tr></thead>
      <tbody>${S.rooms.map(r=>{ const f=freeSlots(r.id,now()); return `<tr>
        <td><b>${esc(r.name)}</b></td><td>${esc(r.type)}</td><td>Level ${r.level}, Block ${esc(r.block)}</td><td>${r.seats}</td><td class="hint">${esc(r.features)}</td>
        <td><button class="ib" data-act="avail" data-id="${r.id}">${r.active?`${f} free slot${f===1?'':'s'}`:'—'} · View</button></td>
        <td>${r.active?'<span class="pill st-checked-in"><i></i>Active</span>':'<span class="pill st-completed"><i></i>Inactive</span>'}</td>
        <td style="white-space:nowrap"><button class="ib" data-act="roomForm" data-id="${r.id}">Edit</button> <button class="ib r" data-act="roomDelAsk" data-id="${r.id}">Remove</button></td></tr>`;}).join('')}</tbody>
    </table></div>`, `<button class="btn sm" data-act="roomForm">+ Add new room</button>`);
}

function vAdminBookings() {
  const f = S.adminFilter;
  const list = S.bookings.filter(b=>f==='all'||b.status===f).sort((a,b)=>b.start-a.start);
  return ashell('admin-bookings','Manage Bookings','View all student reservations and monitor their status.', `
    <div class="filters">${['all',...Object.keys(STATUS)].map(s=>`<button class="chip ${f===s?'on':''}" data-act="afilter" data-s="${s}">${s==='all'?'All':STATUS[s]} (${s==='all'?S.bookings.length:S.bookings.filter(b=>b.status===s).length})</button>`).join('')}</div>
    <div class="panel tw"><table>
      <thead><tr><th>Reference</th><th>Student</th><th>Room</th><th>Date & time</th><th>Attendees</th><th>Status</th><th></th></tr></thead>
      <tbody>${list.map(b=>`<tr><td><b>${b.ref}</b></td><td>${studentName(b.userId)}</td><td>${esc(room(b.roomId)?.name||'(removed room)')}</td>
        <td>${fD(b.start)}<div class="hint">${fT(b.start)} – ${fT(b.end)}</div></td><td>${b.attendees}</td><td>${pill(b.status)}</td>
        <td><button class="ib" data-act="bookDetail" data-ref="${b.ref}">Details</button></td></tr>`).join('') || '<tr><td colspan="7" class="hint">No bookings with this status.</td></tr>'}</tbody>
    </table></div>`);
}

function vAdminLogs() {
  const q = S.logQ.toLowerCase();
  const list = S.logs.filter(l=>!q||`${l.actor} ${l.action} ${l.ref}`.toLowerCase().includes(q));
  return ashell('admin-logs','Reservation Logs','Historical reservation records and room usage activity.', `
    <div style="max-width:360px;margin-bottom:14px"><input class="mini" data-bind="logQ" placeholder="Search by student, room or reference…" value="${esc(S.logQ)}"></div>
    <div class="panel tw"><table>
      <thead><tr><th>Date & time</th><th>Actor</th><th>Activity</th><th>Reference</th></tr></thead>
      <tbody>${list.map(l=>`<tr><td style="white-space:nowrap">${fDT(l.t)}</td><td><b>${esc(l.actor)}</b></td><td>${esc(l.action)}</td><td class="hint">${l.ref}</td></tr>`).join('') || '<tr><td colspan="4" class="hint">No matching records.</td></tr>'}</tbody>
    </table></div>`);
}

function vAdminUsers() {
  const st = S.users.filter(u=>u.role==='student');
  return ashell('admin-users','Manage Users','Registered students and their study preferences.', `
    <div class="panel tw"><table>
      <thead><tr><th>Name</th><th>Matric no.</th><th>Email</th><th>Preferred area</th><th>Usual free time</th><th>Bookings</th></tr></thead>
      <tbody>${st.map(u=>`<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.matric)}</td><td>${esc(u.email)}</td><td>${esc(u.area)}</td><td class="hint">${esc((u.free||[]).join(', ')||'—')}</td><td>${S.bookings.filter(b=>b.userId===u.id).length}</td></tr>`).join('')}</tbody>
    </table></div>`);
}

function fmtHour(h) {
  const hr = Math.floor(h), min = Math.round((h - hr) * 60);
  const ampm = hr >= 12 ? 'PM' : 'AM', h12 = hr % 12 || 12;
  return `${h12}:${String(min).padStart(2, '0')} ${ampm}`;
}

function vAdminAreas() {
  const cfg = S.crowdConfig;
  const evalH = getEvalHour();
  const evalDay = getEvalDay();

  return ashell('admin-areas', 'Manage Common Areas', 'Configure common areas, classroom timetables, special events, and prediction rules.', `

    <!-- 1. COMMON AREAS STATUS TABLE -->
    <div class="panel tw" style="margin-bottom:18px">
      <h3>Common Areas</h3>
      <table>
        <thead><tr><th>Area</th><th>Location</th><th>Capacity</th><th>Calculated Prediction</th><th>Student Live Update</th><th></th></tr></thead>
        <tbody>${S.areas.map(a => {
          const pred = calcAreaPrediction(a), p = pred.pct, baseLv = level(p), live = liveActive(a);
          return `<tr>
            <td><b>${esc(a.name)}</b><div class="hint">Base: ${a.basePct}%</div></td>
            <td>${esc(a.loc)}</td>
            <td>${a.cap} seats</td>
            <td>
              <div class="row" style="gap:8px"><span class="badge lvl-${baseLv}"><i></i>${LV[baseLv]}</span><b>${p}%</b></div>
              <div class="hint" style="margin-top:3px">${esc(pred.reason)}</div>
            </td>
            <td>
              ${live
                ? `<div class="row" style="gap:8px"><span class="badge lvl-${a.live.level}"><i></i>${LV[a.live.level]}</span><span class="hint">${a.live.n} vote${a.live.n>1?'s':''} (${esc(a.live.votes)})</span></div>
                   <div class="hint" style="margin-top:3px">Reported ${ago(a.live.t)}</div>`
                : `<span class="hint">No active live report</span>`}
            </td>
            <td><button class="ib" data-act="areaForm" data-id="${a.id}">Edit</button></td>
          </tr>`;
        }).join('')}</tbody>
      </table>
    </div>

    <!-- 2. CLASSROOM TIMETABLES (GROUPED BY CLASSROOM, MON-FRI) -->
    <div class="panel tw" style="margin-bottom:18px">
      <div class="row between" style="margin-bottom:10px;flex-wrap:wrap;gap:10px">
        <div>
          <h3 style="margin:0">Classroom Timetables (Mon – Fri)</h3>
          <div class="hint">Upload a classroom's weekly schedule or manage its Monday–Friday lessons without cluttering the table.</div>
        </div>
        <button class="btn sm" data-act="addClassroom">+ Add Classroom</button>
      </div>
      <table>
        <thead><tr><th>Classroom / Lab</th><th>Block</th><th>Weekly Load (Mon–Fri)</th><th>Last Updated</th><th></th></tr></thead>
        <tbody>${S.timetables.map(t => {
          const lessons = t.lessons || [];
          const activeDays = DAYS_LIST.filter(d => lessons.some(l => l.day === d));
          return `<tr>
            <td><b>${esc(t.venue)}</b></td>
            <td>Block ${esc(t.block)}</td>
            <td>
              <b>${lessons.length} lesson${lessons.length === 1 ? '' : 's'}</b>
              <div class="hint">${activeDays.length ? activeDays.map(d => d.slice(0, 3)).join(', ') : 'No lessons uploaded'}</div>
            </td>
            <td class="hint">${ago(t.updatedAt || now())}</td>
            <td style="white-space:nowrap">
              <button class="ib" data-act="manageTt" data-id="${t.id}">Upload / Manage Schedule</button>
              <button class="ib r" data-act="ttRoomDel" data-id="${t.id}">Remove</button>
            </td>
          </tr>`;
        }).join('') || '<tr><td colspan="5" class="hint">No classrooms configured. Click "+ Add Classroom" to begin.</td></tr>'}</tbody>
      </table>
    </div>

    <!-- 3. SPECIAL EVENTS -->
    <div class="panel tw" style="margin-bottom:18px">
      <div class="row between" style="margin-bottom:10px">
        <div><h3 style="margin:0">Events</h3><div class="hint">Schedule special events that may affect crowd levels in specific areas.</div></div>
        <button class="btn sm" data-act="evForm">+ Add Event</button>
      </div>
      <table>
        <thead><tr><th>Event Name</th><th>Affected Area</th><th>Time Window</th><th>Crowd Boost</th><th></th></tr></thead>
        <tbody>${S.events.map(ev => {
          const ar = S.areas.find(x => x.id === ev.areaId);
          return `<tr>
            <td><b>${esc(ev.name)}</b></td>
            <td>${esc(ar ? ar.name : '—')}</td>
            <td>${fmtHour(ev.start)} – ${fmtHour(ev.end)}</td>
            <td>+${ev.extraPct}%</td>
            <td><button class="ib r" data-act="evDel" data-id="${ev.id}">Remove</button></td>
          </tr>`;
        }).join('') || '<tr><td colspan="5" class="hint">No special events scheduled.</td></tr>'}</tbody>
      </table>
    </div>

    <!-- 4. PREDICTION ENGINE SETTINGS (MOVED BELOW EVENTS) -->
    <div class="panel">
      <div class="row between" style="flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <div>
          <h3 style="margin:0">Prediction Engine Settings</h3>
          <div class="hint">Evaluating for: <b>${esc(evalDay)}, ${fmtHour(evalH)}</b> ${(cfg.simHour !== null || cfg.simDay) ? '(Simulated Preview)' : '(Live System Clock)'}</div>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <label class="hint" for="simD">Preview Day:</label>
          <select id="simD" class="mini" style="width:auto;padding:6px 10px" data-act="setSimDay">
            <option value="" ${!cfg.simDay?'selected':''}>Today (${new Date().toLocaleDateString('en-US',{weekday:'short'})})</option>
            ${DAYS_LIST.map(d => `<option value="${d}" ${cfg.simDay===d?'selected':''}>${d}</option>`).join('')}
          </select>
          <label class="hint" for="simH">Time:</label>
          <select id="simH" class="mini" style="width:auto;padding:6px 10px" data-act="setSimHour">
            <option value="" ${cfg.simHour===null?'selected':''}>Real Clock (${fmtHour(new Date().getHours() + new Date().getMinutes()/60)})</option>
            <option value="8.5" ${cfg.simHour===8.5?'selected':''}>08:30 AM (Breakfast + Pre-Class)</option>
            <option value="11.0" ${cfg.simHour===11.0?'selected':''}>11:00 AM (Class Change Surge)</option>
            <option value="13.0" ${cfg.simHour===13.0?'selected':''}>01:00 PM (Lunch Peak)</option>
            <option value="15.0" ${cfg.simHour===15.0?'selected':''}>03:00 PM (Afternoon Class Gap)</option>
            <option value="20.5" ${cfg.simHour===20.5?'selected':''}>08:30 PM (Night Quiet / Event Check)</option>
          </select>
        </div>
      </div>

      <form data-form="crowdConfig" class="grid2" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px">
        <div><label class="flabel">Breakfast Start (24h)</label><input class="mini" type="number" step="0.5" min="0" max="23.5" name="breakfastStart" value="${cfg.breakfastStart}" required></div>
        <div><label class="flabel">Breakfast End (24h)</label><input class="mini" type="number" step="0.5" min="0" max="23.5" name="breakfastEnd" value="${cfg.breakfastEnd}" required></div>
        <div><label class="flabel">Lunch Start (24h)</label><input class="mini" type="number" step="0.5" min="0" max="23.5" name="lunchStart" value="${cfg.lunchStart}" required></div>
        <div><label class="flabel">Lunch End (24h)</label><input class="mini" type="number" step="0.5" min="0" max="23.5" name="lunchEnd" value="${cfg.lunchEnd}" required></div>
        <div><label class="flabel">Night Quiet Start (24h)</label><input class="mini" type="number" step="0.5" min="0" max="23.5" name="nightStart" value="${cfg.nightStart}" required></div>
        <div><label class="flabel">Night Quiet End (24h)</label><input class="mini" type="number" step="0.5" min="0" max="23.5" name="nightEnd" value="${cfg.nightEnd}" required></div>
        <div><label class="flabel">Class Surge Window (mins)</label><input class="mini" type="number" min="5" max="90" name="transitionMins" value="${cfg.transitionMins}" required></div>
        <div style="display:flex;align-items:flex-end"><button class="btn sm" style="width:100%">Save Rules</button></div>
      </form>
    </div>
  `);
}