function createDrillRace({update,error}) {
  const endpoint = 'https://headless-znmrmeidzpi-chiispiitas-140b.wix-site-host.com/api/game';
  const solving = new Set();
  let session = null, timer = 0, busy = false, creating = false, state = null;
  const key = () => Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2,'0')).join('');
  async function send(session, type, data) {
    const response = await fetch(endpoint, {method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({type, token:session.token, code:session.code, ...data})});
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not reach the room.');
    return result;
  }
  function accept(result) {
    if (state && (result.index < state.index || state.phase === 'finished' ||
        (state.phase !== 'lobby' && result.phase === 'lobby'))) return;
    state = result;
    update(result);
  }
  function poll() {
    clearTimeout(timer);
    if (!session || state?.phase === 'finished') return;
    const active = session;
    timer = setTimeout(async () => {
      try {
        const result = await send(active,'state');
        if (session === active) accept(result);
      } catch (err) { if (session === active) error(err.message); }
      if (session === active) poll();
    }, state?.phase === 'race' ? 280 : 650);
  }
  async function connect(type, code, data) {
    if (creating || session) return;
    creating = true;
    const active = {code,token:key()};
    session = active;
    try {
      const result = await send(active,type,data);
      if (session !== active) {
        active.code = result.code;
        void send(active,'leave').catch(() => {});
        return;
      }
      active.code = result.code;
      accept(result);
      poll();
    } catch (err) {
      if (session === active) { session = null; error(err.message); }
    } finally { creating = false; }
  }
  async function act(type,data) {
    if (!session || busy) return;
    const active = session;
    busy = true;
    try {
      const result = await send(active,type,data);
      if (session === active) accept(result);
    } catch (err) { if (session === active) error(err.message); }
    finally { if (session === active) busy = false; }
  }
  return {
    open: setup => connect('drillCreate','',{setup,name:'Host',emoji:'🚀'}),
    join: code => connect('join',code.trim().toUpperCase(),{name:'Guest',emoji:'⚡'}),
    profile: (name,emoji) => act('profile',{name,emoji}),
    start: () => act('start'),
    async solve(index, answer) {
      if (!session || solving.has(index)) return;
      const active = session;
      solving.add(index);
      try {
        const result = await send(active, 'solve', {index, answer});
        if (session === active) accept(result);
      } catch (err) { if (session === active) error(err.message); }
      finally { if (session === active) solving.delete(index); }
    },
    leave() {
      if (session?.code) void send(session,'leave').catch(() => {});
      clearTimeout(timer);
      session = state = null;
      solving.clear();
      busy = false;
    }
  };
}
createDrillRace.emoji = '🐱 🐶 🦊 🐼 🐸 🐙 🐝 🐢 🚀 ⚡ 🌵 🍉'.split(' ');
