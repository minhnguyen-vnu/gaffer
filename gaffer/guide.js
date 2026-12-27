// Gaffer: everything that explains the game. First steps for a new manager, one tip after each early match, help for every page, and plain words for every instruction.
{
  const G = Gaffer, U = G.UI, { esc, actions, pos, rt } = U, EDITION = 13, TIP_MATCHES = 6;

  // ---------- plain words for the tactics ----------
  const HINTS = {
    m: ['Fewer goals for you, and fewer for them.', 'Attack and defence get the same care.', 'More goals for you, and more for them.'],
    s: { balanced: 'Nothing special, and no weakness.', possession: 'Keep the ball. Needs good passers in midfield.', press: 'Win the ball near their goal. Very tiring.', counter: 'Wait, then break. Needs quick forwards.', direct: 'Long balls. Needs strong forwards who win headers.' },
    l: ['Defend near your own goal. Safe, but far from theirs.', 'Defend at the usual distance.', 'Push up. Catches more of them offside, but risky if they are quick.'],
    w: { mixed: 'Attacks come from everywhere.', left: 'Most attacks go down your left.', middle: 'Most attacks go through the middle.', right: 'Most attacks go down your right.' },
    k: ['Few fouls and hardly any cards, but they get more time.', 'The usual number of cards.', 'Stops more attacks, but more free kicks for them and twice the cards.'],
    p: ['You have the ball a lot, but create little.', 'More of the ball, fewer chances.', 'A bit of both.', 'More chances, less of the ball.', 'Straight for goal. Many chances at both ends, and tiring.'],
  };
  const hint = (k, v) => HINTS[k]?.[v] || '';

  // ---------- help for every page ----------
  const HELP = {
    home: ['Home', [['The yellow button', 'It always takes you to the next thing. Days pass until something happens: a match, a decision or the end of the season. If you only ever press this one, the game still works.'], ['Your chances', 'The green, grey and red bar shows how likely a win, a draw and a defeat are with your team and tactics of this moment.'], ['Ask my assistant', 'He looks at your next match and says who is tired or out of form, who should play, and which formation suits your men. One tap does it, one tap takes it back.'], ['Scout report', 'Who the next opponent will probably play, who is dangerous, and where they can be hurt.'], ['Get my team ready', 'Rests tired players for this match and sets good tactics for this opponent. The button is there when something can be better.'], ['The board', 'Your bosses. Wins fill their bar, defeats empty it. When it is empty you lose your job.']]],
    squad: ['Squad', [['Statistics', 'Matches, goals, assists, marks and cards of every player, for each season and each competition.'], ['Move a player', 'Drag him to any spot, and his position follows. You can also tap two players to swap them.'], ['The small letters', 'His position. White is fine, yellow is unusual for him, red is wrong for him: he plays worse there.'], ['The number', 'How good he is in that spot today. Tired players and players out of position are worth less.'], ['The bar under his name', 'His energy. Below about 65% he plays clearly worse.'], ['Tactics', 'Change one and look at the win chance above it: it shows at once if the change helps.'], ['All players', 'Everybody with age, form and goals. A small green number shows how much he has improved since the season began. Here you also choose what they train.'], ['One player', 'Tap him to choose what he trains most, to praise him or to ask for more. Praise works when he has played well.'], ['Saved squads', 'Keep different teams, for example one for the league and one for the cups. Resting tired players and who takes penalties and corners are set there too.']]],
    market: ['Transfers', [['Buy a player', 'Tap him, then make an offer. First you agree a price with his club, then a wage with him.'], ['Can you get him?', 'Money does not buy everybody. Big clubs and rivals keep their best men. The page of a player says how hard it is and why. It gets easier when his contract ends soon, when he hardly plays or when he wants to leave.'], ['When', 'Only in summer and in January. In between you can look around and keep a shortlist.'], ['Two limits', 'The transfer budget pays the clubs. The wage room pays the players every week. You need both.'], ['Scout tips', 'Your scouts look for your weakest positions and list players who are better, affordable and want to come.'], ['Borrow a player', '"To borrow" lists players other clubs would lend you until the summer, for a small fee and his wage. You can have four.'], ['Sell a player', 'Open him from the Squad page and put him up for sale. Offers arrive on the Home page.']]],
    calendar: ['Calendar', [['Days pass', 'The yellow button lets the days run by and stops when something needs you: a decision, an offer, a draw or a match. Press it again to stop earlier.'], ['A day', 'Tap a day to see what is planned. "Go to this day" lets the time pass until then.'], ['The pictures', 'Red ones need you: a press conference, a meeting with the board, the last day of the transfer window. The grey one on the right is the training of that day.'], ['Training', 'Choose it for every day without a match. Days off bring strength back, hard training makes young players better, and "Match plan" helps in the next match. If you choose nothing, your assistant does it for you.'], ['Two colours in a bar', 'The strong colour is how fit a player is today, the light one how fit he will be on the day of the match.'], ['Striped days', 'The national teams play. Your internationals are away and come back tired, and sometimes injured.']]],
    comps: ['Competitions', [['Your matches', 'Every match of your season. Tap one you have played to read its report.'], ['The colours', 'Blue leads to the Champions League, orange to the Europa League, red means relegation.'], ['GD', 'Goal difference: goals scored minus goals conceded. It decides between clubs with the same points.'], ['Knockout map', 'Choose the Champions League or your cup. Every column is a round, the lines show who meets whom next, and your club is yellow. Tap a tie to see its matches.'], ['Champions League', 'Eight matches in one big table. The top eight go straight to the round of 16, places 9 to 24 play for the other eight places, and the rest are out.'], ['Cups', 'One match per round, and the loser is out. In Europe the later rounds have two matches, and the goals are added up.']]],
    club: ['Club', [['Ask the board', 'More money, more room for wages or more time. They say yes more often when they are pleased with you.'], ['Your records', 'Your biggest win, your longest run without defeat and the players who did most for you.'], ['Facilities', 'Better buildings cost money once and help for ever. Only one can be built at a time.'], ['Contracts', 'A player whose contract runs out in June leaves for nothing. Tap him to offer a new one.'], ['Loans', 'Young players improve faster when they play. Send them to another club for a season.'], ['Save to a file', 'The game saves by itself. A file protects your career if the browser is cleared, and moves it to another computer.']]],
    live: ['The match', [['Possession', 'The slider under the pitch. Left keeps the ball, right goes for goal. It works at once.'], ['How brave', 'Attack more when you need a goal, defend when you are ahead.'], ['Shouts', 'Each one changes how they play for ten minutes. "Come on!" usually brings more chances, "Stay calm" fewer fouls and fewer attacks, "Waste time" slows both teams down, but the referee adds a minute.'], ['Change a player', 'Tap him on the pitch or in the list of players, then pick who comes on.'], ['Formation and subs', 'Stops the match and opens your board. Drag players anywhere, or drag a substitute onto the pitch.'], ['Which way?', 'Each goal has the colour of the team that defends it. After half-time the teams change ends.'], ['When the game stops', 'A foul gives the other team a free kick, or a penalty if it happens in the box. A dashed yellow line shows where the last defender stood at an offside.'], ['Extra time', 'Only in cup matches that end level: 30 more minutes with one more substitution. If nobody wins, you choose who takes the penalties.'], ['Speed', 'Watch at 1×, 2× or 4×. "Key moments" shows only the chances.']]],
    words: ['Words', [['Rating', `How good a player is, up to 99. ${[88, 80, 73, 65].map(rt).join(' ')} mean world class, very good, good and average.`], ['Positions', `${['GK', 'CB', 'LB', 'RB'].map(p => `${pos(p)} ${G.POS_NAME[p].toLowerCase()}`).join(', ')}, ${['DM', 'CM', 'AM', 'LW', 'RW', 'ST'].map(p => `${pos(p)} ${G.POS_NAME[p].toLowerCase()}`).join(', ')}.`], ['Fitness', 'His energy. It drops when he plays and comes back with rest.'], ['Form', 'How well he has played lately, from 1 to 10. Around 6.7 is normal.'], ['Morale', 'His mood. Playing, winning and kept promises make him happy.'], ['Potential', 'The rating he can still reach. Young players grow, older ones fade.'], ['Offside', 'A player may not wait past the last defender when a team-mate passes to him. If he does, the other team gets the ball.'], ['Added time', 'Minutes the referee adds for goals, injuries and substitutions. The clock then shows 45+2 or 90+4.'], ['Expected goals', 'How many goals the chances were worth. It tells you who played better, whatever the score says.']]],
  };
  function help(k) {
    const at = HELP[k] ? k : HELP[U.state.tab] ? U.state.tab : 'home', [title, list] = HELP[at];
    U.sheet(`<h2 style="padding-inline-end:46px">Help: ${title}</h2><div class="seg small">${Object.entries(HELP).map(([q, [n]]) => `<button data-do="help:${q}" aria-pressed="${q === at}">${n}</button>`).join('')}</div><dl class="help">${list.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`, true);
  }

  // ---------- first steps ----------
  const STEPS = [
    ['team', 'Meet your team', 'See who plays where. Drag anyone you want to move.'],
    ['plan', 'Get your team ready', 'Your assistant picks good tactics for the first match.'],
    ['scout', 'Look for a new player', 'Your scouts know who would make you better. You can also skip this.'],
    ['match', 'Play your first match', 'Watch it, change things while it runs, or take the result at once.'],
  ];
  const TIPS = ['Tired players play worse. When the Home page warns you about them, press "Get my team ready".', 'Need a goal? During a match, tap "Attacking" or move the possession slider to the right.', 'Tap any player to see his strengths, his contract and what he is worth.', 'In Transfers, "Scout tips" shows who would make your team better and wants to come.', 'Matches in the week tire your team. Keep a second squad for the cups: Squad, then "Saved squads".', 'On the Club page you can build a better training ground. Your players then improve faster.'];
  const own = () => { const g = G.W.guide; return g && typeof g === 'object' && Array.isArray(g.seen) ? g : null; };
  const active = () => { const g = own(); return !!g && !g.off; };
  const fresh = () => active() && G.W.career.p === 0;
  function begin() { G.W.guide = { seen: [], off: false }; G.W.told = EDITION; }
  function seen(k) { if (!fresh() || own().seen.includes(k)) return; G.W.guide = { ...own(), seen: [...own().seen, k] }; G.soon(); }

  function firstSteps() {
    const g = own(), at = STEPS.find(([k]) => !g.seen.includes(k))?.[0];
    return `<section class="first"><h3>Your first steps</h3><p>Do these in any order. Or just press the yellow button at the top: it always takes you to the next thing.</p><ol>${STEPS.map(([k, t, d], i) => { const ok = g.seen.includes(k); return `<li><button data-do="step:${k}" class="${ok ? 'ok' : k === at ? 'now' : ''}"><i aria-hidden="true">${ok ? '✓' : i + 1}</i><span><b>${t}</b>${ok ? '<span class="sr">, done</span>' : ''}<small>${d}</small></span></button></li>`; }).join('')}</ol><p style="margin:12px 0 0"><button class="link" data-do="nosteps">I know the game, hide this</button></p></section>`;
  }
  const NEWS = [['Every player, season by season', 'Open a player: matches, goals, assists and marks of every season, and his last matches.'], ['Statistics of your team', 'On the squad page, press "Statistics". Choose a season and a competition, and tap a column to sort.'], ['Only football', 'Gaffer has a front page of its own now. The three small games are gone.']];
  /** What a manager should read first on the home page: first steps, a tip, or what is new in the game. */
  function top() {
    const W = G.W;
    if (fresh()) return firstSteps();
    if (active() && W.career.p <= TIP_MATCHES) return `<div class="msg tip"><b>Good to know</b><p>${TIPS[W.career.p - 1]}</p><button class="link" data-do="nosteps">No more tips</button></div>`;
    if ((W.told || 0) < EDITION) return `<div class="msg"><b>New in the game</b><ul class="fresh">${NEWS.map(([t, d]) => `<li><b>${t}.</b> ${d}</li>`).join('')}</ul><button class="btn" data-do="toldnew">Got it</button></div>`;
    return '';
  }
  /** Before the very first kick-off: what can be done while the ball is rolling. */
  const coach = () => `<div class="panel"><h3>Your first match</h3><p>You can lead your team while it plays:</p><ul class="fresh"><li><b>Slide "Possession"</b> to keep the ball or to go for goal.</li><li><b>Tap a player</b> on the pitch to see how tired he is, or to replace him.</li><li><b>Press "Formation and subs"</b> to stop the match and drag your players around.</li></ul><p>Nothing you press can break anything.</p><button class="btn" data-do="lvplay">Kick off</button></div>`;

  Object.assign(actions, {
    help,
    step(k) {
      seen(k);
      if (k === 'team') { U.state.sq = 'team'; return U.show('squad'); }
      if (k === 'plan') return actions.ready();
      if (k === 'scout') return actions.view('tips');
      U.toMatch(); actions.go(); // offers that arrive on the way wait on the home page
    },
    nosteps() { G.W.guide = { seen: own()?.seen || [], off: true }; G.save(); U.show('home', true); },
    toldnew() { G.W.told = EDITION; G.save(); U.show('home', true); },
  });
  Object.assign(G, { Guide: { hint, top, begin, seen, fresh, coach } });
}
