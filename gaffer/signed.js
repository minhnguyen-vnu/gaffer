// Gaffer: contracts of your own men that run out in June. The assistant says whom to keep and what each of them asks for, and can sign them all in one go.
{
  const G = Gaffer, { clamp } = G, D = G.Deals, M = G.Market;
  const TEAM = 11, SQUAD = 18, OLD = 32, YOUNG = 24, UNHAPPY = 30; // his place in the squad by strength; ages; the mood below which nobody signs
  /** Whose contract ends this June, the best first. */
  const ending = () => G.squad(G.W.me).filter(p => p.ct <= G.W.season && p.lp < 0 && !p.bye).sort((a, b) => b.o - a.o);
  function opinion(p) {
    const list = G.squad(G.W.me), rank = list.filter(q => q.o > p.o).length, own = list.filter(q => q !== p && q.pos === p.pos && q.o >= p.o && q.ct > G.W.season).length;
    if (p.pos === 'GK' && !list.some(q => q !== p && q.pos === 'GK' && q.ct > G.W.season)) return [true, 'You have no other goalkeeper.'];
    if (p.age < YOUNG && p.pot >= G.club(G.W.me).rep + 1) return [true, 'He can still become much better.'];
    if (rank < TEAM && p.age < OLD + 3) return [true, 'He is one of your best eleven.'];
    if (rank < SQUAD && p.age < OLD && own < 2) return [true, 'You need him for the squad.'];
    return [false, p.age >= OLD ? 'He is getting older and slower.' : 'Others are better in his position.'];
  }
  /** What the assistant thinks: [{ p, keep, why, ask, can }]. `can`: the money is there for him too, when all before him have signed. */
  function advice() {
    let room = M.room(), purse = G.club(G.W.me).budget;
    return ending().map(p => ({ p, op: opinion(p), ask: D.asks(p) })).sort((a, b) => b.op[0] - a.op[0]).map(({ p, op: [keep, why], ask }) => {
      if (!keep) return { p, keep, why, ask, can: false };
      if (p.mor < UNHAPPY) return { p, keep: false, why: 'He is too unhappy to talk about a new contract.', ask, can: false };
      if (G.W.talks['r' + p.i]?.shut) return { p, keep: false, why: 'He has broken off the talks.', ask, can: false };
      const more = ask.wage - p.w, can = more <= room && ask.bonus <= purse;
      if (can) { room -= more; purse -= ask.bonus; }
      return { p, keep, why: can ? why : 'There is not enough money left for him.', ask, can };
    });
  }
  /** Signs everybody the assistant would keep, for what they ask. Returns the players. */
  function renew() { const l = advice().filter(a => a.can); l.forEach(a => D.finish(a.p, { ...a.ask })); return l.map(a => a.p); }
  Object.assign(G, { Signed: { ending, advice, renew } });
}
