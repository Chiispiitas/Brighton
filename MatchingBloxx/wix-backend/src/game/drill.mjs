import rules from './rules.cjs';
const { GameError } = rules;
import questions from './drill-questions.cjs';

const emoji = '🐱 🐶 🦊 🐼 🐸 🐙 🐝 🐢 🚀 ⚡ 🌵 🍉'.split(' ');
const words = 'ABLE ACID AGED ALSO AMEN APEX AQUA ARCH AREA ARID ATOM AUNT AUTO AWAY AXIS BABY BACK BAKE BALL BAND BANK BARK BARN BASE BATH BEAD BEAM BEAN BEAR BEAT BEEF BELL BELT BEND BEST BIRD BITE BLUE BOAR BOAT BOLD BOLT BOND BONE BOOK BOOM BOOT BORE BOSS BOTH BOWL BULB BUMP BURN BURR BUSH BUZZ CAFE CAGE CAKE CALF CALL CALM CAMP CANE CAPE CARD CARE CARP CART CASE CASH CASK CAST CAVE CELL CHEF CHEW CHIN CHIP CHOP CITY CLAM CLAW CLAY CLIP CLUB COAL COAT COIL COIN COLD COLT COMB COOK COOL COPE CORD CORE CORK CORN COST COZY CRAB CREW CROP CUBE CULT CURL DAMP DARE DART DASH DATE DAWN DAYS DEAL DECK DEEP DEER DELI DENT DESK DIAL DICE DIET DILL DIME DINE DIRT DISC DISH DIVE DOCK DOES DOLL DOME DOOM DOOR DOSE DOVE DOWN DRAW DRIP DROP DRUM DUCK DUEL DULL DUNE DUSK DUST DUTY DYED EARN EAST EASY ECHO EDGE EDIT EELS ELKS EMIT EVEN EXAM EXIT FACE FACT FADE FAIR FAKE FALL FAME FANG FARE FARM FAST FATE FAWN FEAR FEAT FEED FEEL FEET FELL FERN FILE FILL FILM FIND FINE FIRE FIRM FISH FIZZ FLAG FLAK FLAP FLAT FLEA FLEW FLIP FLOP FLOW FOAL FOAM FOLD FOLK FOND FONT FOOD FOOL FOOT FORD FORE FORK FORM FORT FOWL FREE FRET FROG FUEL FULL FUME FUND FUSE GAIN GALE GAME GAPE GATE GAZE GEAR GEEK GENE GERM GIFT GILL GILT GIST GIVE GLAD GLEE GLOW GLUE GOAL GOAT GOES GOLD GOLF GONE GONG GOOD GORE GOWN GRAB GRAD GRAM GRAY GRID GRIN GRIP GRIT GROW GULF GULL GULP GURU GUSH GUST HAIL HAIR HALE HALF HALL HALT HAND HANG HARD HARE HARK HARM HARP HASH HATE HAUL HAWK HAZE HEAD HEAL HEAP HEAR HEAT HEEL HEIR HELD HELP HEMP HERB HERD HERE HERO HIDE HIGH HIKE HILL HILT HINT HIRE HISS HIVE HOAX HOCK HOLD HOLE HOLY HOME HONE HOOD HOOF HOOK HOOP HOPE HORN HOSE HOST HOUR HOWL HUGE HULL HUMP HUNT HURL HUSH HYMN'.split(' ');

function check(ok, message, status = 400) {
  if (!ok) throw new GameError(message, status);
}
function profile(input) {
  const name = typeof input.name === 'string' ? input.name.trim().slice(0, 18) : '';
  check(emoji.includes(input.emoji), 'Choose an emoji.');
  return { name: name || 'Player', emoji: input.emoji };
}
export function roomWord() {
  return words[crypto.getRandomValues(new Uint32Array(1))[0] % words.length];
}
export function createDrill(code, actor, input) {
  const settings = input.setup;
  check(settings && !questions.validate(settings), 'Check the question settings.');
  return { drill: true, code, host: actor, expiresAt: Date.now() + 3600000, phase: 'lobby',
    players: [{ key: actor, id: 1, score: 0, ...profile(input) }],
    deck: questions.generate(settings), index: 0, wins: [], started: 0 };
}
export function drillCommand(room, actor, type, input, now) {
  let player = room.players.find(p => p.key === actor);
  if (type === 'join' && !player) {
    check(room.phase === 'lobby' && room.players.length < 2, 'This room is full or has started.', 409);
    room.players.push({ key: actor, id: 2, score: 0, ...profile(input) });
    return;
  }
  check(player, 'Join the room first.', 403);
  if (type === 'profile') {
    check(room.phase === 'lobby', 'The race has started.', 409);
    Object.assign(player, profile(input));
  } else if (type === 'start') {
    check(actor === room.host && room.phase === 'lobby' && room.players.length === 2, 'Two players are needed to start.', 409);
    room.phase = 'race';
    room.started = now;
  } else if (type === 'solve') {
    if (room.phase !== 'race' || input.index !== room.index) return;
    check(input.answer === room.deck[room.index].answer, 'Try again.');
    player.score++;
    room.wins.push(player.id);
    room.index++;
    if (room.index === room.deck.length) {
      room.phase = 'finished';
      room.finished = now;
    }
  } else if (type === 'leave') {
    if (room.phase !== 'finished') room.phase = 'closed';
  } else check(false, 'Unknown race action.');
}
export function drillView(room, actor) {
  const me = room.players.find(p => p.key === actor);
  check(me, 'Join the room first.', 403);
  const q = room.phase === 'race' ? room.deck[room.index] : null;
  return {code: room.code, phase: room.phase, me: me.id, host: actor === room.host,
    players: room.players.map(({id, name, emoji, score}) => ({id, name, emoji, score})),
    total: room.deck.length, index: room.index, wins: room.wins,
    elapsed: room.started ? Math.max(0, (room.finished || Date.now()) - room.started) : 0,
    question: q && {left: q.left, right: q.right, symbol: q.symbol} };
}
