(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const setup = $('setup'), game = $('game'), results = $('results'), answer = $('answer');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const sounds = Object.fromEntries(['start', 'correct', 'wrong', 'finish'].map(name => {
    const cue = new Audio('assets/' + name + '.mp3');
    cue.preload = 'auto';
    cue.volume = name === 'correct' ? .38 : .52;
    return [name, cue];
  }));

  function read(key) {
    try { return JSON.parse(localStorage.getItem('arithmetic.' + key)); }
    catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem('arithmetic.' + key, JSON.stringify(value)); }
    catch { /* Practice remains available in private or restricted browsers. */ }
  }

  let round = null, frame = 0, effect, hosting = false, room = null;
  const menu = $('menu'), online = $('online'), lobby = $('lobby');
  const race = createDrillRace({ update: receiveRace, error: message => {
    $('race-error').textContent = message;
    $('race-error').hidden = !message;
  }});

  function sound(name) {
    const cue = sounds[name];
    cue.currentTime = 0;
    cue.play().catch(() => {});
  }

  function formatTime(ms) {
    const tenths = Math.floor(ms / 100);
    return Math.floor(tenths / 600) + ':' + String(Math.floor(tenths / 10) % 60).padStart(2, '0') + '.' + tenths % 10;
  }

  function show(screen) {
    for (const section of [menu, online, lobby, setup, game, results]) section.hidden = section !== screen;
    $('race-error').hidden = true;
    $('exit').hidden = screen === menu;
  }

  function paintTimer() {
    const time = formatTime(performance.now() - round.started);
    if ($('timer').textContent !== time) $('timer').textContent = time;
    frame = requestAnimationFrame(paintTimer);
  }

  function paintQuestion(animate) {
    const question = round.questions[round.index];
    $('expression').textContent = question.left + ' ' + question.symbol + ' ' + question.right;
    $('progress').textContent = (round.index + 1) + ' / ' + (room ? room.total : round.questions.length);
    $('track').style.setProperty('--progress', round.index / (room ? room.total : round.questions.length));
    $('feedback').textContent = '';
    answer.value = '';
    answer.removeAttribute('aria-invalid');
    if (effect) effect.cancel();
    if (animate && !motion.matches && $('expression').animate) {
      effect = $('expression').animate([
        { opacity: .55, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'none' }
      ], { duration: 105, easing: 'ease-out' });
    }
  }

  function begin(settings) {
    const questions = ArithmeticQuestions.generate(settings);
    cancelAnimationFrame(frame);
    round = { questions, settings, index: 0, misses: 0, started: performance.now() };
    show(game);
    paintQuestion(false);
    paintTimer();
    answer.focus({ preventScroll: true });
    sound('start');
  }

  function finish() {
    const { started, settings, index, misses } = round;
    const duration = performance.now() - started;
    cancelAnimationFrame(frame);
    $('result-time').textContent = formatTime(duration);
    $('solved').textContent = index + '/' + settings.count;
    $('misses').textContent = misses;
    $('pace').textContent = (duration / index / 1000).toFixed(1) + ' s';
    if (room) {
      const rival = room.players.find(player => player.id !== room.me);
      const me = room.players.find(player => player.id === room.me);
      $('result-heading').textContent = me.score === rival.score ? 'Tie' : me.score > rival.score ? 'You win' : rival.name + ' wins';
      $('solved').textContent = me.score + '/' + room.total;
      $('best').hidden = true;
      $('again').hidden = true;
      show(results);
      $('result-heading').focus();
      sound('finish');
      return;
    }
    $('result-heading').textContent = 'Finished';
    $('again').hidden = false;
    const mode = settings.operations.length === 3 ? 'all' : settings.operations.join('+');
    const key = 'best.' + [mode, settings.from, settings.to, settings.count].join('.');
    let best = read(key);
    if (!misses && (!best || duration < best)) {
      best = duration;
      save(key, best);
    }
    $('best').hidden = !best;
    if (best) $('best').textContent = 'Best clean time · ' + formatTime(best);
    show(results);
    $('result-heading').focus({ preventScroll: true });
    sound('finish');
  }

  function attempt(committed) {
    if (!round || game.hidden) return;
    if (answer.value && Number(answer.value) === round.questions[round.index].answer) {
      if (room) { race.solve(round.index, Number(answer.value)); return; }
      round.index++;
      if (round.index === (room ? room.total : round.questions.length)) {
        finish();
      } else {
        paintQuestion(true);
        sound('correct');
      }
    } else if (committed && answer.value) {
      round.misses++;
      answer.value = '';
      answer.setAttribute('aria-invalid', 'true');
      $('feedback').textContent = 'Try again';
      sound('wrong');
      if (!motion.matches && answer.animate) {
        answer.animate([{ transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], 125);
      }
    }
  }

  const operationInputs = [...setup.querySelectorAll('[name="operation"]')];
  const stored = read('settings.v2');
  const settings = read('settings.v3') || stored || read('settings');
  if (settings) {
    const operations = settings.operations || (settings.operation === 'all' ?
      operationInputs.map(input => input.value) : [settings.operation]);
    const restored = { ...settings, operations };
    if (!ArithmeticQuestions.validate(restored)) {
      if (settings.operations || stored) {
        $('from').value = settings.from;
        $('to').value = settings.to;
      }
      for (const input of operationInputs) input.checked = operations.includes(input.value);
      setup.elements.count.value = String(settings.count);
    }
  }
  setup.addEventListener('change', () => { $('setup-error').hidden = true; });
  setup.addEventListener('submit', event => {
    event.preventDefault();
    const settings = {
      from: $('from').valueAsNumber, to: $('to').valueAsNumber,
      operations: operationInputs.filter(input => input.checked).map(input => input.value),
      count: Number(setup.elements.count.value)
    };
    const error = ArithmeticQuestions.validate(settings);
    $('setup-error').textContent = error;
    $('setup-error').hidden = !error;
    if (error) return;
    save('settings.v3', settings);
    if (hosting) race.open(settings);
    else begin(settings);
  });
  answer.addEventListener('input', () => {
    answer.value = answer.value.replace(/[^0-9]/g, '').slice(0, 4);
    if (answer.value) {
      $('feedback').textContent = '';
      answer.removeAttribute('aria-invalid');
      attempt(false);
    }
  });
  $('entry').addEventListener('submit', event => {
    event.preventDefault();
    attempt(true);
  });
  $('pad').addEventListener('click', event => {
    const button = event.target.closest('button[data-key]');
    if (!button || game.hidden) return;
    const key = button.dataset.key;
    answer.focus({ preventScroll: true });
    if (key === 'enter') {
      attempt(true);
      return;
    }
    answer.value = key === 'erase' ? answer.value.slice(0, -1) : (answer.value + key).slice(0, 4);
    if (answer.value) {
      $('feedback').textContent = '';
      answer.removeAttribute('aria-invalid');
      attempt(false);
    }
  });
  function playerList(target, state) {
    target.replaceChildren(...[...state.players].sort((a,b) => b.score - a.score || a.id-b.id).map(player => {
      const row = document.createElement('li');
      row.textContent = player.emoji + ' ' + player.name + (state.phase === 'lobby' ? '' : ' · ' + player.score);
      return row;
    }));
  }

  function receiveRace(state) {
    const previous = room;
    room = state;
    if (state.phase === 'closed') {
      reset();
      $('race-error').textContent = 'The other player left.';
      $('race-error').hidden = false;
      return;
    }
    if (state.phase === 'lobby') {
      if (lobby.hidden) {
        show(lobby);
        const me = state.players.find(player => player.id === state.me);
        $('player-name').value = me.name;
        $('player-emoji').value = me.emoji;
      }
      $('lobby-code').textContent = state.code;
      playerList($('lobby-players'), state);
      $('start-race').hidden = !state.host;
      $('start-race').disabled = state.players.length !== 2;
      return;
    }
    const initial = !previous || previous.phase === 'lobby';
    if (initial) {
      round = {started: performance.now() - state.elapsed, questions: [], index: 0, misses: 0, settings: {count: state.total}};
      show(game);
      $('race-board').hidden = false;
      paintTimer();
      answer.focus({preventScroll:true});
      sound('start');
    }
    playerList($('race-board'), state);
    if (!initial && state.index > previous.index) {
      const winner = state.wins[state.index-1];
      if (winner !== state.me) {
        const sweep = $('emoji-sweep');
        sweep.textContent = state.players.find(player => player.id === winner).emoji;
        if (sweep.getAnimations) sweep.getAnimations().forEach(animation => animation.cancel());
        sweep.animate(motion.matches ? [{opacity:1},{opacity:0}] : [
          {opacity:0,transform:'translateX(-70vw)'},{opacity:1,offset:.29},{opacity:1,offset:.65},{opacity:0,transform:'translateX(70vw)'}
        ], 510);
        sound('wrong');
      } else sound('correct');
    }
    if (state.phase === 'finished') {
      round.index = state.index;
      if (!game.hidden) finish();
    } else if (initial || state.index !== previous.index) {
      const q = state.question;
      round.index = state.index;
      round.questions[state.index] = {...q, answer: q.symbol === '+' ? q.left+q.right : q.symbol === '−' ? q.left-q.right : q.left*q.right};
      paintQuestion(!initial);
    }
  }

  function reset() {
    race.leave();
    cancelAnimationFrame(frame);
    round = room = null;
    $('race-board').hidden = true;
    show(menu);
  }

  $('solo').onclick = () => { hosting = false; setup.querySelector('.start').firstChild.textContent = 'Start '; show(setup); };
  $('multi').onclick = () => show(online);
  $('host-room').onclick = () => { hosting = true; setup.querySelector('.start').firstChild.textContent = 'Create room '; show(setup); };
  $('join-room').onsubmit = event => { event.preventDefault(); race.join($('room-code').value); };
  for (const emoji of createDrillRace.emoji) $('player-emoji').add(new Option(emoji, emoji));
  $('profile').onsubmit = event => {
    event.preventDefault();
    race.profile($('player-name').value, $('player-emoji').value);
  };
  $('start-race').onclick = () => race.start();
  $('again').addEventListener('click', () => begin(round.settings));
  $('exit').addEventListener('click', reset);
})();
