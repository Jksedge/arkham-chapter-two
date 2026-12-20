const guides={
 1:{
  role:"Protect the team and strike back",
  turn:"Stay close to whoever is gathering clues. Once per round, after an enemy attacks anyone at your location, Daniela can immediately fight it. With [2] ready, you can even pull an enemy onto yourself and provoke an attack. Check that you can survive the hit first. If it attacked you this round, the wrench hits harder.",
  strength:"With 5 combat, Daniela can fight from the first turn. A single enemy attack can give you both a counterattack and a clue if you were the target and have [22] in hand.",
  risk:"With only 5 sanity, repeated horror can end your game early. [3] also hurts you each time you deal damage until you’ve triggered it three times. Leave enough health to clear it before the scenario ends or risk physical trauma.",
  team:"Keep [16] beside a vulnerable teammate to absorb damage. If an enemy attacks that teammate, you can still fight back. When possible, engage enemies yourself before attacking so a missed swing won’t hit your partner.",
  solo:"Look for [88] in your opening hand. With 2 intellect, save [24] for a difficult location. Play it as your first action for one clue, or two if an enemy is there, without provoking an attack. Then use your remaining actions to fight or move on."
 },
 4:{
  role:"Gather clues and handle a fight",
  turn:"Play [34] and investigate early. Once per round, a successful investigation lets Joe draw a card. See what you draw before planning the rest of the turn. If it’s [5] during your turn, reveal it for two more cards. You can play it later for resources and healing.",
  strength:"With 4 intellect and 4 combat, Joe can switch jobs mid-turn. At a location with three clues, commit [39] to a [31] investigation. One success can collect all three and trigger Joe’s draw.",
  risk:"Willpower and agility are both 2, so keep useful skill icons for encounter tests. If [6] lands in your hand, plan when to spend its five resources. Ending with it in hand costs two experience.",
  team:"Take the locations with several clues and let a dedicated fighter go first if you’re engaged. If your fighter is elsewhere, [19] lets you deal with an enemy before getting back to the clues.",
  solo:"Joe is the rulebook’s first solo pick. Look for a cheap investigation boost and a weapon. On a one-clue location, save the kit’s supplies and investigate normally. Use [38] to bypass high shroud, but remember that discovering a clue this way won’t trigger Joe’s draw."
 },
 7:{
  role:"Slip past enemies and keep moving",
  turn:"Trish gets an extra action each turn just for evading. When an enemy catches you, try that first. After a successful evade, exhaust [8] to draw a card if you need to stay, or move to a connecting location if you’re finished here.",
  strength:"Her 4 agility and 4 intellect make her good at both escaping and finding clues. [50] combines them in one investigation that won’t provoke an attack. Succeed by two or more and you can automatically evade an enemy there.",
  risk:"Combat and willpower are both 2. [9] punishes your usual escape plan. Evading it puts one of your clues back on the location. If you can’t pay, it readies, engages you and attacks immediately.",
  team:"Go before a teammate who needs a clear path. Evade an enemy engaged with you so the team can investigate or move while it’s exhausted. Ask a fighter to deal with your Operative or a hunter that keeps catching up.",
  solo:"Keep [49] for clues and income. Leave slow enemies behind once a room is clear. For enemies you must defeat, evade first and then fire [45]. It tests agility and deals extra damage against an exhausted target."
 },
 10:{
  role:"Switch spells to meet the next challenge",
  turn:"Start with the job that matters most this round. Use [11] to find a Spell or Item and play it at a discount. Once per round, after playing an asset, Dexter can play a different one from hand at its cost or return another non-story asset he controls to hand.",
  strength:"Dexter has 5 willpower. [59] lets him fight with it and [62] lets him investigate with it. After playing another asset, you can pick up a spent spell and pay to replay it later with fresh charges.",
  risk:"Without the right spell, Dexter has just 2 combat and 2 intellect. [12] blocks playing assets and using your other assets’ abilities. Prioritize its difficulty 5 willpower test and commit [90] if available.",
  team:"Ask which job the group needs before spending your resources. If the fighter is busy, keep an attack spell ready. When enemies are under control, use your investigation spell’s extra clue on locations with several clues.",
  solo:"Look for a clue tool and a way to handle an early enemy. Keep [89] to fund the second asset. You can still test with either spell without spending a charge for its bonus. Save those bonuses for a second clue or a finishing blow, and watch the symbol penalties."
 },
 13:{
  role:"Reuse skill cards when a test matters",
  turn:"Commit [94] from your hand to an important test. Once it’s in your discard pile, Isabelle can take one direct horror to commit it again on a later test of her own. She can do this once per round, and the reused skill shuffles back into her deck after the test.",
  strength:"Isabelle can patch a weak skill when it counts. [14] also lets her follow a combat shot with an agility shot by exhausting the guns and spending another ammo. Save a useful skill for the harder shot.",
  risk:"She has 9 sanity but only 5 health. [15] deals one direct damage, two if you have 6 or fewer sanity left, and three if you have 3 or fewer. Check both tracks before paying horror to reuse a skill.",
  team:"Commit a skill from hand to help a teammate at your location. Once discarded, it can help on your own turn too. Keep [73] ready to heal damage to investigators or allies nearby, and step in when the group needs another attacker.",
  solo:"With 2 intellect, look for [62] to investigate using 4 willpower. Keep two resources for [78] when you might fail an investigation by one or two. If [102] appears, clear it before repeated enemy arrivals eat into the sanity you need for skills."
 }
}
function displayGuide(hero){
 const guide=guides[hero.position]
 id('guideName').textContent='How to play '+hero.name
 id('guideRole').textContent=guide.role
 const body=id('advice')
 body.replaceChildren()
 const topics={turn:'A typical turn',strength:'Strengths',risk:'Weaknesses',team:'Group play',solo:'True solo'}
 const referenced=[]
 for(const [key,title] of Object.entries(topics)){
  const block=document.createElement('div')
  const heading=document.createElement('h3')
  heading.textContent=title
  const p=document.createElement('p')
  for(const part of guide[key].split(/(\[\d+\])/)){
   if(!part.startsWith('[')){p.append(part);continue}
   const card=cards.find(c=>c.position===Number(part.slice(1,-1)))
   if(!referenced.includes(card))referenced.push(card)
   const link=document.createElement('button')
   link.textContent=card.name
   link.onclick=()=>openCards(referenced,card)
   p.append(link)
  }
  block.append(heading,p)
  body.append(block)
 }
}
