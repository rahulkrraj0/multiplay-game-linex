export const gameGuideEnrichment = {
  "2048": {
    sections: [
      {
        heading: "Reading the board before the next slide",
        paragraphs: [
          "Treat each move as a change to the whole grid, not a way to move one favorite tile. Before sliding, trace where the largest tile and the next two values will land. If the move breaks their order, prefer a smaller merge that keeps your chain intact; a high score is less useful when it leaves the board locked.",
          "A strong corner plan needs a tidy edge beside the anchor. Keep values descending along that edge and use the neighboring row as a staging lane. When matching tiles are separated, clear the lower-value blockers first rather than sweeping the big tile away from its corner just to force an immediate merge.",
          "A common mistake is pressing the same direction repeatedly because it feels safe. A slide that changes nothing may not spawn a new tile, but it also cannot solve a blocked lane. Scan for a legal move that opens space while preserving the ordered edge, and use the reverse direction only when it has a specific recovery purpose.",
        ],
      },
      {
        heading: "Practice routines and puzzle variations",
        paragraphs: [
          "For practice, play one short run in which you focus only on keeping the largest tile anchored, then review the move that first broke your row. A second run can focus on maintaining two empty cells near the top of the board. These simple constraints make it easier to notice why a position became difficult.",
          "The familiar goal is 2048, but the same sliding rules support longer score-chasing sessions and larger target tiles. Some versions also offer undo, timed play, or alternate board sizes; those options change how much risk is sensible, so check the active mode rather than assuming every edition uses identical settings.",
          "When the board gets crowded, count open spaces before attempting a chain. A merge creates one empty cell, while a fresh tile usually consumes one, so a move may not improve the total capacity. Plan around the cells that stay open after the spawn, not only the satisfying merge animation.",
        ],
      },
    ],
    faqs: [
      { question: "Should I always keep one direction unused?", answer: "Keeping the direction that would dislodge your anchor unused is a useful guideline, not an absolute rule. Break it only when the board is otherwise stuck and you can restore the descending order immediately." },
      { question: "Why did two equal tiles fail to merge?", answer: "A tile can merge only once during a single move. If another tile already combined into it on that slide, it cannot absorb a second tile until a later turn." },
      { question: "Does every move create a new tile?", answer: "A new tile appears after a slide that changes the board. A direction that leaves every tile in place is not a move and does not add another tile." },
      { question: "Is the 2048 tile the only way to finish?", answer: "It is the standard milestone, but many versions let you keep playing for a larger tile or a higher score after you reach it." },
    ],
  },
  arrows: {
    sections: [
      {
        heading: "Solve by dependency, not by guessing",
        paragraphs: [
          "Think of each arrow as a dependency: it can leave only after every piece crossing its outward route has moved. Start with a slow scan of the board edge, then follow each clear route inward. Removing an available arrow can unlock several others, so choose moves that open a shared corridor rather than simply clearing the nearest piece.",
          "Bent arrows are easy to misread because the route follows the drawn path, not an imagined straight line from the arrowhead. Trace each segment to the edge before tapping. When two routes overlap, note which arrow blocks the other and clear the outer dependency first; this turns a crowded picture into a sequence of small decisions.",
          "The most expensive mistake is tapping blocked arrows repeatedly. Lives are limited, and a failed attempt gives no new information if you have not checked the path. Pause, inspect the entire exit lane, and use a hint only after you have identified what makes the remaining candidates uncertain.",
        ],
      },
      {
        heading: "How to practice increasingly dense boards",
        paragraphs: [
          "On an easy board, name a legal first move before you touch the screen, then predict at least one arrow it will release. On later levels, repeat the same process after every removal. This habit builds spatial awareness and makes the board feel like a solvable ordering problem instead of a reaction test.",
          "Different levels may vary in board dimensions, arrow shape, and the number of lives or hints available. Those are difficulty changes, not alternate movement rules: an arrow still needs a clear path to the perimeter. If a level offers a reset, use it to test a new order rather than spending lives on random taps.",
          "After a mistake, look for the specific line of sight you overlooked. Was an arrowhead aimed through a bend, did a neighboring piece cross the route, or did the path reach the edge on another side? Recording that distinction is more useful than memorizing a single opening sequence because generated layouts can change.",
        ],
      },
    ],
    faqs: [
      { question: "Can I move an arrow partway to make room?", answer: "No. An arrow either has a completely clear route and exits the board, or it is blocked. The puzzle is about finding a safe removal order rather than repositioning pieces." },
      { question: "What should I inspect when an arrow looks free?", answer: "Trace its full drawn path all the way to the board boundary and check every crossing segment. A route can be blocked farther from the arrowhead than it first appears." },
      { question: "Are hints required to complete a level?", answer: "Hints are optional assistance. Use them when you have checked the visible dependencies and still cannot identify a clear route; they do not replace the rule that each exit must be unobstructed." },
      { question: "Do larger boards use different rules?", answer: "The path-clearance rule stays the same. Larger grids simply create more crossings and dependencies, so careful scanning becomes more important." },
    ],
  },
  bluff: {
    sections: [
      {
        heading: "Build a reputation opponents can misread",
        paragraphs: [
          "Bluff works best when your declarations are difficult to classify. If you always tell the truth, attentive players can safely ignore your claims; if every turn is a lie, they will challenge you automatically. Mix honest plays with modest bluffs, and pay attention to who challenges quickly and who waits for a large pile.",
          "Keep a rough count of the ranks you have seen and the cards still in your hand. Exact certainty is rare, but knowing that most cards of a rank are accounted for can make a claim suspicious. Also remember that players may discard multiple cards at once, so a confident challenge should consider the number laid down as well as the announced rank.",
          "A common mistake is to dump too many cards in one risky play. A caught bluff makes you take the whole pile, which can turn a small hand into a huge one. Near the end of a round, compare the cost of holding cards with the pile size and choose a challenge only when the evidence or timing favors it.",
        ],
      },
      {
        heading: "Table habits, variants, and the final card",
        paragraphs: [
          "When you are close to going out, do not assume opponents will let a final declaration pass. A single-card claim can attract attention because the winner is near, so choose a rank you can defend when possible. If you must bluff, consider whether your discard changes the next player's options or makes the pile unattractive to challenge.",
          "House rules differ on whether a player who has no legal cards must pass, how many cards may be laid down, and whether challenges happen immediately or after a short window. Agree on those details before starting. The basic rhythm remains rank declarations, face-down discards, and a penalty for the player whose honesty is disproved.",
          "In a rematch, vary your timing rather than trying to remember a fixed sequence of lies. Players learn patterns quickly, but they also reveal habits: someone who challenges only large plays can be fed a small bluff, while an impulsive challenger can be baited with a truthful declaration.",
        ],
      },
    ],
    faqs: [
      { question: "Is it smart to challenge every large discard?", answer: "Not automatically. A large play can be honest, and a failed challenge transfers the whole pile to you. Use the visible card counts, the player's behavior, and the cost of the pile to make the decision." },
      { question: "Can I play a true declaration while holding other ranks?", answer: "Yes. You may play the cards matching the required rank and keep unrelated cards in your hand. The challenge concerns the cards just placed, not your whole hand." },
      { question: "What if the last player is challenged?", answer: "Resolve the reveal and its pile penalty first. If the player who claimed to go out was caught bluffing, they pick up the pile and the round continues." },
      { question: "Do all Bluff games use the same rank order?", answer: "Many versions advance through ranks in a fixed sequence, but house rules can change the starting rank or allow flexible declarations. Confirm the table's sequence before the deal." },
    ],
  },
  callbreak: {
    sections: [
      {
        heading: "Estimate tricks with a whole hand in mind",
        paragraphs: [
          "A bid is a forecast, not a wish. Count likely winners first: high spades, aces in side suits, and long suits that may become winners after opponents run out. Then discount cards that look powerful but can be beaten or trumped. A conservative estimate is often better than relying on several uncertain tricks.",
          "During play, remember which high cards and spades have already appeared. A low spade may be valuable if it can draw out an opponent's trump, while a strong side-suit card can be saved to take control after the suit has been shortened. Follow the compulsory-win rule carefully; it can force you to spend a winner earlier than planned.",
          "A frequent mistake is treating every trick above the bid as harmless. Overtricks add only a small bonus in common scoring, and repeated overbidding can leave the hand exposed. Track your contract as the round unfolds and use low cards to shed danger when the team at the table has already secured enough tricks.",
        ],
      },
      {
        heading: "Partnership etiquette and regional rule sets",
        paragraphs: [
          "Call Break is often played individually, but table customs still matter. Do not rely on secret signals or assume another player will rescue your bid. Lead cards that communicate useful information through legal play: a suit you open, a high card you choose, and the moment you use a trump all shape what others can infer.",
          "Regional versions can change the number of rounds, how overtricks count, what happens when a player has no spades, or whether following suit requires beating the current card. Read the game's on-screen rules if they differ from a familiar table. A sound plan depends on the exact contract and scoring used in that room.",
          "At the end of a hand, compare the result with your original estimate. If a long suit produced fewer tricks than expected, ask whether opponents had enough trumps or whether you led it too late. Reviewing the bid and the first few leads gives a practical lesson for the next deal.",
        ],
      },
    ],
    faqs: [
      { question: "Should I bid one trick for every high card?", answer: "Not necessarily. A high card is not guaranteed to win if opponents can trump or if the suit is led after they have discarded it. Consider suit length, trump control, and who is likely to lead." },
      { question: "When should I lead a spade?", answer: "A spade lead can draw out opposing trumps or secure a trick, but it may also help an opponent with a higher spade. Lead with a purpose and keep track of the cards already played." },
      { question: "Does an overtrick always improve my score?", answer: "The scoring shown by a particular version determines that. Common rules award a small amount per overtrick, but excessive extra tricks can be less useful than making a more accurate bid." },
      { question: "Why was I forced to play a higher card?", answer: "Some Call Break rules require a player who can beat the current highest card in the led suit to do so. This compulsory-win rule makes card order and hand planning especially important." },
    ],
  },
  carrom: {
    sections: [
      {
        heading: "Turn a good aim into a repeatable shot",
        paragraphs: [
          "Before releasing the striker, picture the coin's route after impact and where the striker will finish. A direct shot is not always best if it leaves the striker near a pocket or blocks your next baseline placement. Small changes in contact angle often matter more than maximum power, especially when a coin sits close to a cushion.",
          "Use the frame for bank shots when a straight line is blocked, but choose the cushion point deliberately. The reflection angle gives a useful first estimate; then adjust for how the striker and coin respond in the game. A soft practice shot can reveal whether the current board rewards a shallow cut or a firmer, direct hit.",
          "A common mistake is focusing only on pocketing your own coin. The striker can pocket by accident, and the Queen may need a cover on the same or following turn depending on the mode. Before every shot, check the foul risk, Queen status, and whether the result leaves a playable position rather than simply celebrating a successful contact.",
        ],
      },
      {
        heading: "Choosing between points and clearing the board",
        paragraphs: [
          "In a point-style match, compare the value of the Queen and your remaining coins with the risk of leaving an opponent an easy finish. In a clear-the-board game, a defensive touch can be more valuable than a difficult pocket if it moves your last coin into a favorable angle or protects a pending Queen cover.",
          "Carrom can be played as singles or as two partnerships, and scoring conventions vary between tables. Some versions use a Queen bonus, a fixed number of boards, or different foul penalties. Check the selected mode before planning a comeback around a rule that may belong to a different format.",
          "When your opponent has the better angle, a gentle safety shot can still help. Move a coin away from a direct pocket path or leave the striker in a place that limits their approach. Learning to create awkward positions makes the game less dependent on spectacular shots and more about consistent control.",
        ],
      },
    ],
    faqs: [
      { question: "Is maximum striker power the best choice?", answer: "Usually not. Strong shots can scatter coins or send the striker toward a pocket. Use only enough force to reach the target, then adjust after observing how the board responds." },
      { question: "When is the Queen considered covered?", answer: "In common rules, you must pocket a coin of your color on the same shot or your next shot after pocketing the Queen. If you miss that window, the Queen returns to the board." },
      { question: "Can a bank shot be planned without a direct line?", answer: "Yes. Aim at a cushion so the striker rebounds toward the coin, then account for the contact angle and available space. Bank shots are useful when another piece blocks a straight route." },
      { question: "Do all Carrom modes use the same scoring?", answer: "No. Clear-the-board, point games, singles, and doubles can use different targets and Queen bonuses. Check the active mode's instructions before a match." },
    ],
  },
  checkers: {
    sections: [
      {
        heading: "Forced captures make position a resource",
        paragraphs: [
          "Because a legal capture must be taken in this version, a piece that appears to be a free target may actually be bait. Before moving a checker forward, inspect every jump it could invite and ask where the forced landing would leave your opponent. A deliberate sacrifice is useful only when the follow-up gains material or a promotion.",
          "Keep pieces connected so they can protect one another, but do not pack every checker into a static wall. A formation needs escape squares and a route toward the king row. The center gives flexible diagonals; a piece stranded on the edge has fewer choices and can be forced into an unfavorable capture.",
          "A common mistake is racing for a king while ignoring the back rank. A newly crowned king is powerful, but an opponent may trade pieces or create a jump chain before your promotion is safe. Count the forced sequence through its final landing, not just the first capture shown on the board.",
        ],
      },
      {
        heading: "Endgames, draw awareness, and friendly variants",
        paragraphs: [
          "With few pieces left, switch from broad development to concrete counting. Compare the number of available moves, look for a route that traps the enemy king, and avoid giving away a checker just to maintain a threat that cannot be completed. A king's backward movement makes patience and square control especially important.",
          "Checkers has regional versions with different board sizes, king movement, capture priorities, and promotion rules. English draughts normally uses short-range kings; international draughts uses a larger board and flying kings. The game here follows its own displayed rules, so do not import a tournament rule from another variation without checking.",
          "For practice, replay a position from the moment a capture became compulsory. Find both the safest response and the strongest continuation. Reviewing that decision teaches more than memorizing openings because small changes in the forced jump sequence can reverse which side controls the endgame.",
        ],
      },
    ],
    faqs: [
      { question: "Can I decline a capture to protect a piece?", answer: "Not when the game's mandatory-capture rule applies. If a jump is available, you must take a legal capture, so choose the landing square that leaves the best continuation." },
      { question: "Should I trade pieces when I am ahead?", answer: "Often a favorable trade simplifies the path to a win, but do not exchange automatically. Check whether the trade opens a promotion route or leaves the opponent with a king and strong mobility." },
      { question: "Are kings allowed to move multiple squares?", answer: "That depends on the draughts variation. English checkers uses short-range kings that move one diagonal square at a time; other variants may permit longer king moves." },
      { question: "What is the safest way to earn a king?", answer: "Advance with support and count the captures your opponent must take. Reaching the back row is valuable only if the forced route does not expose your other pieces or give away a decisive chain." },
    ],
  },
  "connect-four": {
    sections: [
      {
        heading: "Think in playable threats, not just patterns",
        paragraphs: [
          "A visible line of three matters only if its winning square can actually receive a disc. Gravity means a tempting empty space may be buried under another column's gaps. Before building a threat, trace the column from the bottom and count how many turns are needed before the target row becomes reachable.",
          "A good move can do two jobs: extend one of your lines while occupying a square that would complete the opponent's line. Scan horizontal, vertical, and both diagonal directions after every placement. Center columns participate in many patterns, but an unguarded central setup can also hand your rival the exact support they need.",
          "A common mistake is playing a disc directly beneath an opponent's winning space. The move may appear defensive, yet it can make their threat playable on the next turn. Check the support square above your move as well as the line you are trying to block; in this game, the order of empty cells is part of the strategy.",
        ],
      },
      {
        heading: "Create forks and manage move order",
        paragraphs: [
          "A fork is strongest when it produces two different playable winning spaces, so one opponent move cannot block both. Setups often require preparing a support disc first. Avoid announcing your plan with a single open three when a careful player can simply occupy its only winning cell.",
          "Move order can matter more than the number of discs you own in a line. A threat on an odd or even row becomes playable at a different point depending on who must fill the spaces beneath it. Use this idea to build a threat that becomes available on your turn, while avoiding a move that makes your opponent's winning row reachable first.",
          "Casual games may use a smaller board, a different connect length, or a pop-out rule that removes a bottom disc. Those variants alter opening plans, so confirm the board and objective before applying standard 7-by-6 strategy. In the classic game, a full board with no line of four is a draw.",
        ],
      },
    ],
    faqs: [
      { question: "Is the center column always the best opening?", answer: "The center offers the most potential lines in the standard grid, which is why it is a strong opening. The best move still depends on the opponent's reply and whether you can stop their immediate threats." },
      { question: "Why can a three-in-a-row be harmless?", answer: "The empty end may be blocked or not yet reachable because discs fall to the lowest open cell. A threat matters only when the winning space is playable on the next turn." },
      { question: "Can both players win on the same move?", answer: "Players place one disc at a time, so only the line created by the current move decides the game. A move can sometimes create multiple winning lines for the mover, which is a fork." },
      { question: "Do Connect Four variants change the strategy?", answer: "Yes. Different board sizes, connect lengths, or pop-out rules change which threats are possible. Check the active mode before using advice for the classic grid." },
    ],
  },
  crazyeights: {
    sections: [
      {
        heading: "Shape the discard pile around your hand",
        paragraphs: [
          "The strongest suit call is usually one you can follow again, not simply the suit you like most. Before playing an eight, count your cards by suit and think about whether the next player is likely to be short in the suit you name. A wild card can rescue a difficult hand, but it is also valuable control.",
          "When you have several legal cards, prefer a discard that reduces a suit you cannot support later or leaves you with connected options. Watch which suits opponents draw or avoid. Their visible choices do not reveal every card, but repeated hesitation can suggest a shortage that makes a future suit change effective.",
          "A common mistake is saving every eight until the final card. If the discard pile is changing against you, holding all wild cards can force several draws and leave a large penalty in your hand. Use one when it protects tempo or breaks an unfavorable suit, while keeping another option for a later emergency if possible.",
        ],
      },
      {
        heading: "End-round timing and house-rule differences",
        paragraphs: [
          "When another player has one card left, prioritize a move that disrupts their likely exit: change to a suit they may lack or use a legal action that costs them a turn. Still consider your own hand value. If your remaining cards are expensive, ending the round quickly can be better than holding an ideal interruption.",
          "Crazy Eights tables differ on how many cards are drawn when no play is available, whether a playable draw must be used immediately, and how the first discard is handled. Some scoring systems assign face values differently or play to a target other than 100. Confirm those details before treating a score as a universal rule.",
          "If the stock runs low, the discard pile can become a strategic resource. Keep the current top card visible and avoid unnecessary changes to a suit that helps your hand. A long round rewards tracking what has been played, because a suit may become safe to call once its strongest alternatives are gone.",
        ],
      },
    ],
    faqs: [
      { question: "Should I play an eight as soon as I can?", answer: "Not always. Save it if your current suit is comfortable and the wild card could later break a lock, but spend it before a bad hand forces you into repeated draws or a high penalty." },
      { question: "How do I choose the next suit?", answer: "Choose a suit you can continue with, especially one where you hold several cards. When an opponent is close to going out, consider a suit they may not be able to follow." },
      { question: "What if the draw pile is empty?", answer: "Many versions reshuffle the discard pile while keeping its top card in place. If your table uses a different rule, follow the instructions shown for that game." },
      { question: "Does Crazy Eights always end at 100 points?", answer: "No. A 100-point target is common, but point values and match targets vary by house rule. Check the scoring for the version being played." },
    ],
  },
  hearts: {
    sections: [
      {
        heading: "Pass with a plan, then watch the suits disappear",
        paragraphs: [
          "Passing three cards is a chance to shape the hand, not a routine place to send your highest cards. A high spade can protect you from the Queen, while removing a short suit may let you discard a penalty heart later. Decide what risk you are accepting before you pass, and remember that a card sent away may return across the table.",
          "Count the cards in each suit as tricks are played. When you become void in a suit, you gain the option to discard a heart or the Queen on a later trick led in that suit. That freedom is powerful, but it can also help an opponent who is trying to shoot the moon, so read the table before unloading penalties.",
          "A common mistake is treating every high card as dangerous. A high card in a suit with no penalty cards can win a safe trick or help you control the lead. The real danger is taking hearts or the Queen, so consider what has already been played and whether you can choose the suit of the next trick.",
        ],
      },
      {
        heading: "Spot a moon attempt and manage the score",
        paragraphs: [
          "A player collecting many high cards and winning several early tricks may be attempting to Shoot the Moon. If you notice that pattern, take a safe trick when you can, lead a suit they may be unable to follow, or hold a card that can interrupt their control. Waiting until the final heart is often too late.",
          "The passing direction changes through the hand cycle, and some versions rotate players or adjust the moon bonus. Track which deal is active so your pass goes to the intended opponent. Scoring commonly ends when someone reaches a threshold such as 100, but the lowest score wins and local settings may set another limit.",
          "In late play, estimate the penalty cards still outstanding rather than trying to avoid every trick. If the Queen has already fallen and most hearts are gone, a controlled trick can be safer than letting another player dictate every lead. Keep enough low cards to escape a suit when the remaining penalties appear.",
        ],
      },
    ],
    faqs: [
      { question: "Which cards are safest to pass?", answer: "There is no universal safe set. High spades can help control the Queen, while short suits can create discard opportunities. Choose based on your hand and whether you want to avoid points or attempt a moon." },
      { question: "How can I stop a Shoot the Moon attempt?", answer: "Watch for a player winning early tricks and collecting hearts. If possible, take a trick with a penalty card or lead a suit that forces them to spend control before the hand is over." },
      { question: "Should I avoid every trick?", answer: "No. Tricks without hearts or the Queen may be harmless, and taking one can give you control of the next lead. Focus on the penalty cards, not the trick count alone." },
      { question: "Does the Queen of Spades always score 13?", answer: "That is the standard rule in many versions. Some house rules change the Queen's value or the moon bonus, so check the active scoring before play." },
    ],
  },
  "joker-duel": {
    sections: [
      {
        heading: "Draft an engine instead of chasing one big hand",
        paragraphs: [
          "A useful joker is one you can trigger repeatedly, not merely the one with the largest printed bonus. Look at your current hand levels, the ranks and suits you are already seeing, and the number of discards available. A modest bonus that appears every round can outscore a spectacular effect that rarely activates.",
          "Separate chip bonuses from multiplier bonuses when judging a purchase. Extra chips provide a stable floor, while a multiplier pays off when your base hand already produces enough chips. If several jokers reward the same suit or hand type, draft toward that shared condition instead of splitting your plan across unrelated combinations.",
          "A common mistake is breaking a strong hand to chase a new synergy at the last moment. Before spending a discard, compare the likely score of the current selection with the best realistic redraw. Keep a backup hand type in mind; flexibility helps when a deck refuses to deliver the exact rank or suit your engine wants.",
        ],
      },
      {
        heading: "Manage rounds, upgrades, and multiplayer pressure",
        paragraphs: [
          "In a best-of-three duel, winning the current round may be more important than building an engine for an imaginary long match. If you have a clear scoring lead, choose a reliable hand and protect it. If you are behind, take a calculated risk by targeting the joker condition with the highest upside.",
          "Joker effects and available shops can vary between versions. Read each effect carefully, especially whether it triggers on scoring cards, the selected hand, a specific suit, or the final total. A bonus applied before multiplication behaves differently from one that multiplies the whole score, so plan around the stated formula.",
          "Review the losing hand after a duel: was the poker combination too weak, did the joker fail to trigger, or were discards spent too early? Identifying the actual cause helps choose better upgrades next round. Random draws matter, but consistent choices give you more ways to recover from them.",
        ],
      },
    ],
    faqs: [
      { question: "Should I choose chips or multiplier first?", answer: "It depends on your current scoring engine. Chips strengthen the base score, while multiplier bonuses become more valuable when a hand already has a strong chip total." },
      { question: "Can a joker help if my poker hand is weak?", answer: "Yes, if its condition applies to the cards you can realistically select. Check the trigger before drafting and do not assume a bonus activates simply because the joker is equipped." },
      { question: "What is the safest use of a discard?", answer: "Use a discard when the replacement cards have a plausible route to improve the hand or trigger a synergy. Avoid spending every discard early if you may need to repair a later selection." },
      { question: "Are all Joker Duel effects standard poker rules?", answer: "Poker hand rankings are familiar, but jokers, upgrades, and scoring effects belong to this game's variant. Read each effect and follow the formula shown in the duel." },
    ],
  },
  ludo: {
    sections: [
      {
        heading: "Balance token development with immediate threats",
        paragraphs: [
          "Getting every token onto the track creates options, but it also spreads your attention. A token near a rival's capture range may need protection, while a token already close to the home lane can be worth prioritizing. Use each roll to compare progress, safety, and the chance to disrupt an opponent.",
          "Safe squares and blocks are tools for controlling traffic. A block can stop an opponent's route and shelter your own pieces, but it may also trap your tokens behind it. Before building one, check whether you can break it at a useful time and whether a rival has an alternative token approaching from another direction.",
          "A common mistake is always moving the token with the largest roll. That can leave a vulnerable piece exposed or waste a chance to bring a new token out. Consider the full set of legal moves: a smaller advance may win a capture, land safely, or move a token into the colored home stretch.",
        ],
      },
      {
        heading: "Use the race format to choose your risk",
        paragraphs: [
          "When ahead, prioritize safe progress and avoid unnecessary captures that leave your lead token exposed. When behind, a capture can be worth the risk because it costs an opponent a fresh entry roll. The right choice depends on distance to the finish and how many turns remain, not simply on whether a capture is available.",
          "Ludo variants may change the roll needed to enter, whether a six grants another turn, the behavior of stacked tokens, and which squares are safe. Some tables require an exact roll to finish; others allow different endgame rules. Use the on-screen rules for this room and do not assume a family version matches automatically.",
          "Plan around the home column before your token reaches it. Once a piece is near the finish, its useful rolls become constrained, so keep another token moving around the track. That parallel progress gives you a better chance to use an awkward die result without wasting a turn.",
        ],
      },
    ],
    faqs: [
      { question: "Should I bring all four tokens out early?", answer: "Having several tokens gives you choices, but it can also leave them all exposed. Bring out enough to keep flexible moves available, then balance development against the safety of pieces already on the track." },
      { question: "Is a capture always worth taking?", answer: "A capture sends an opponent backward and may grant a bonus roll, but it can leave your own token in danger. Compare the reward with the chance of being captured before choosing." },
      { question: "What should I do with a roll that cannot finish a token?", answer: "Look for a safe square, a useful block, a capture opportunity, or progress for another token. The best move is not always the piece closest to home." },
      { question: "Do all versions require an exact finish roll?", answer: "No. Exact-roll rules are common, but house rules vary. Follow the rule displayed in the game you are playing." },
    ],
  },
  poker: {
    sections: [
      {
        heading: "Make decisions with ranges, not wishful thinking",
        paragraphs: [
          "A starting hand is only a possibility, not a promise. Consider how your two private cards connect with the board, how many opponents remain, and whether the betting action suggests strength. A modest pair can be valuable against one opponent but fragile in a crowded pot with several possible draws.",
          "Position gives you information because acting later lets you see earlier choices. Use that advantage to control pot size with medium-strength hands and apply pressure when the board and your range support it. Pot odds help compare a call with the amount already available, but they do not erase the chance that an opponent has a stronger hand.",
          "A common mistake is calling simply because you have already put chips into the pot. Earlier bets are sunk; the current decision should depend on the price to continue and the likelihood of winning. Folding a weak draw can be the best play, even after an attractive flop or a large prior investment.",
        ],
      },
      {
        heading: "Respect the board and practice without stakes",
        paragraphs: [
          "The community cards can change a hand dramatically. A paired board may create full houses, while three cards of one suit make a flush possible. Before betting, list the strongest plausible hands and decide whether your own cards improve enough to continue. The river is a final information point, not an invitation to bluff every missed draw.",
          "Poker has cash games, tournaments, fixed-limit and no-limit structures, but this browser game uses its own table setup. Confirm whether blinds, betting limits, and chip refresh rules are part of the selected mode. This site offers free-play entertainment only; chips in the game have no cash value and cannot be exchanged for money.",
          "For practice, review one decision per hand rather than judging only by whether you won the pot. A sound call can lose to a lucky river, and a poor bluff can succeed once. Track whether your reasoning matched the board, betting sequence, and opponent count to improve over time.",
        ],
      },
    ],
    faqs: [
      { question: "Can I use the five community cards as my hand?", answer: "Yes. In Hold'em you make the best five-card hand from any combination of your two private cards and the five community cards, including playing the board." },
      { question: "Should I call because I already bet earlier?", answer: "No. Previous chips are already committed. Compare the cost of the current call with the pot and your estimated chance of winning." },
      { question: "Are the chips real money?", answer: "No. This is free-play entertainment. No real money is wagered, won, or lost, and in-game chips have no cash value." },
      { question: "What happens when two players have equal hands?", answer: "If their best five-card hands and kickers are identical, the pot is split according to the game's rules." },
    ],
  },
  racer: {
    sections: [
      {
        heading: "Drive the racing line, not the edge of the track",
        paragraphs: [
          "Approach each bend with a plan: move toward the outside before entry, turn toward the inside near the apex, then unwind toward the outside on exit. This line keeps the corner broad and helps preserve speed. The exact steering response varies, so learn the track with smooth inputs before trying to pass at the last moment.",
          "Acceleration is useful only while the car can stay on the road. Ease off before a tight turn, then build speed as the car straightens. If you are sliding wide, correct gently rather than snapping the steering back and forth; abrupt corrections can cost more time than a brief reduction in throttle.",
          "A common mistake is staring at the opponent instead of looking ahead to the next turn. Watch the route far enough forward to prepare your braking and entry, then use the rival's position as a secondary cue. A clean line often beats a risky collision, especially over a race with multiple laps.",
        ],
      },
      {
        heading: "Overtakes, recovery, and multiplayer variations",
        paragraphs: [
          "Choose an overtaking moment on a straight or after a rival exits a corner slowly. Leave room for both cars and avoid turning across their path. If you make contact with a barrier, focus on regaining control first; trying to recover and pass in the same instant often causes a second collision.",
          "Race formats can differ in lap count, track shape, steering sensitivity, and whether a computer opponent is available. The listed three-lap format is a useful baseline, but follow the current game's HUD if a mode changes it. Consistency over every lap matters more than one spectacular burst of speed.",
          "After a race, remember where you lost time: late braking, wide exits, or repeated wall contact. Improve one corner at a time. Because both players race in real time, a steady lap can build pressure and create mistakes without forcing a dangerous move.",
        ],
      },
    ],
    faqs: [
      { question: "Should I accelerate through every corner?", answer: "No. Reduce speed before a tight bend so you can turn without running wide, then accelerate as the car points down the next straight." },
      { question: "How do I recover after hitting a barrier?", answer: "Make a controlled steering correction and return to the racing line before accelerating hard. A calm recovery prevents a second impact." },
      { question: "Is contact a good way to overtake?", answer: "No. Collisions can slow both cars and leave you out of position. Look for a straight or a clean exit where you can pass without cutting across the other racer." },
      { question: "Does every race have three laps?", answer: "Three laps is the standard format described here, but game modes can differ. Check the race display for the active lap count." },
    ],
  },
  rummy: {
    sections: [
      {
        heading: "Build the required sequence before polishing the hand",
        paragraphs: [
          "A pure sequence is the foundation of a valid declaration in many 13-card rummy versions. Look for adjacent ranks in one suit early, then decide which gaps are worth pursuing. A hand with attractive sets but no pure sequence is still unfinished, so do not let easy-looking combinations distract you from the key requirement.",
          "The discard pile tells a story. A card someone picks up may reveal the suit or rank they are collecting, and a card they throw away may be safe to discard only if it does not help your own plan. Avoid feeding an obvious sequence, but do not hold every risky card forever if it prevents you from completing your melds.",
          "A common mistake is keeping too many speculative combinations. Choose a primary plan and a backup, then release isolated high-value cards when they are unlikely to fit. This reduces deadwood if another player declares and makes each draw more purposeful than collecting cards without a clear arrangement.",
        ],
      },
      {
        heading: "Declaration checks and table variations",
        paragraphs: [
          "Before declaring, verify every group individually: sequences use consecutive ranks of one suit, sets use equal ranks with eligible suits, and the required pure sequence contains no joker. A single invalid group can turn an apparent win into a penalty. Recheck the final discard or finish action required by the active interface.",
          "Rummy has many formats, including different hand sizes, number of decks, joker rules, point caps, and scoring. Indian 13-card rummy is not identical to Gin Rummy or other draw-and-meld games. Use the game's instructions for the number of sequences and valid declarations rather than importing another version's rules.",
          "When an opponent is close to finishing, shift from ideal arrangement to risk management. Reduce high-value ungrouped cards and avoid discarding something that completes a visible run. The goal is not only to make a beautiful hand; it is to finish a valid hand before the table's pace leaves you behind.",
        ],
      },
    ],
    faqs: [
      { question: "Can a joker replace any card in a sequence?", answer: "A joker can help form an impure sequence or set in many versions, but it cannot replace a card in the required pure sequence. Follow the active game's joker rules." },
      { question: "Should I keep a high card for a possible set?", answer: "Only if there is a realistic path to use it. High unmatched cards can create a large penalty, so weigh the potential meld against the value of discarding it early." },
      { question: "Can one hand contain more than two sequences?", answer: "Yes. Extra sequences and sets can organize the remaining cards, but a valid declaration still needs the required number and type of sequences." },
      { question: "Is 13-card Rummy the same as Gin Rummy?", answer: "No. They share the idea of melding cards, but hand size, declaration rules, scoring, and joker use differ. Check which format the game implements." },
    ],
  },
  spades: {
    sections: [
      {
        heading: "Coordinate a contract without table talk",
        paragraphs: [
          "Your bid and your partner's bid form one contract. Estimate your own likely tricks, then leave room for the uncertainty in a partner's hand. Aces and high spades are more dependable than low honors, while long suits may create winners only after the opposing cards are exhausted.",
          "During the hand, remember which suits each player has run out of and which spades remain. If an opponent is void, a side-suit winner may be trumped. If your partner is already winning a trick, a low card can preserve a higher card for a later lead instead of taking a trick the team does not need.",
          "A common mistake is collecting overtricks without checking the bag count. Extra tricks can help meet a contract, but repeated bags may trigger a penalty. Keep a visible sense of the team's cumulative bags and avoid taking a low-value extra trick when the contract is already secure.",
        ],
      },
      {
        heading: "Nil bids, leads, and table formats",
        paragraphs: [
          "A Nil bid changes the partnership's priorities. The bidder wants to avoid every trick, while the partner may need to cover dangerous leads without taking too many tricks themselves. When protecting Nil, lead low cards from suits the bidder may be able to shed, and avoid forcing them to spend a vulnerable high card.",
          "Some Spades tables allow Blind Nil, change the target score, or adjust bag penalties and whether spades may be led before they are broken. Partnerships may also choose different bidding conventions. These are house rules rather than universal assumptions, so review the configuration before planning a long match.",
          "After each hand, check both contract accuracy and the route by which tricks were won. A failed bid may come from an optimistic estimate, a poorly timed trump, or a partner forced to cover Nil. Finding the cause helps you make a more useful bid next time than simply bidding lower.",
        ],
      },
    ],
    faqs: [
      { question: "Should partners bid exactly what they expect to take?", answer: "Each player estimates their own hand, and the combined bid becomes the team contract. A reasonable estimate considers trump control, suit length, and the risk that a high card can be ruffed." },
      { question: "How can I protect a partner's Nil?", answer: "Notice suits they may be void in, lead low cards when safe, and avoid forcing them to win. Your own bid still matters, so balance protection with the team's overall contract." },
      { question: "Are extra tricks always good?", answer: "Extra tricks can help make a contract, but they add bags in common scoring. Track the team's bag total and avoid unnecessary overtricks when the contract is already met." },
      { question: "Can I lead a spade at the start?", answer: "In many versions, spades cannot be led until broken, unless the leader holds only spades. Follow the active table rule if it differs." },
    ],
  },
  sudoku: {
    sections: [
      {
        heading: "Turn candidates into deductions",
        paragraphs: [
          "A candidate list is useful only when it stays accurate. After placing a digit, remove it from the empty cells in that row, column, and box, then revisit any cell that now has one possibility. Updating notes immediately prevents an old candidate from creating a false pair or hiding a forced placement.",
          "Scan one digit at a time across the boxes. If a digit can fit in only one row segment inside a box, it cannot appear elsewhere in that row outside the box. This pointing relationship can unlock several cells even when no individual square looks close to a single. Alternate between cell-based and digit-based scans.",
          "A common mistake is guessing as soon as the board slows down. Instead, compare candidate sets in a row, column, or box and look for pairs, triples, or a digit restricted to one line. If you do make a trial in a variant with undo, mark it clearly and backtrack at the first contradiction rather than treating it as a fact.",
        ],
      },
      {
        heading: "Difficulty, notation, and solving discipline",
        paragraphs: [
          "Easy puzzles often yield to singles and basic cross-hatching; harder ones require combinations of eliminations. Difficulty is not just the number of starting clues. A puzzle with fewer clues can still have a straightforward logical path, while a dense-looking grid may conceal a useful constraint.",
          "Some Sudoku editions provide pencil marks, error highlighting, hints, or a timer. These are aids, not changes to the core rule that each row, column, and 3-by-3 box contains one of every digit. Decide whether you want a coached session or a clean solve, then use hints sparingly enough to preserve the reasoning challenge.",
          "When a contradiction appears, retrace the most recent deduction and the notes it depended on. One incorrect candidate elimination can spread through a board. Checking the chain of reasoning is more reliable than restarting immediately and helps you learn which pattern was misunderstood.",
        ],
      },
    ],
    faqs: [
      { question: "What is the difference between a naked and hidden single?", answer: "A naked single is the only candidate left in one cell. A hidden single is a digit that can appear in only one cell within a row, column, or box, even if that cell has other candidates." },
      { question: "Should I write every candidate in every cell?", answer: "Complete notes help on a difficult puzzle, but they take time. You can note only uncertain areas at first, as long as you update them consistently after each placement." },
      { question: "Can Sudoku use arithmetic?", answer: "Classic Sudoku uses placement logic, not arithmetic. The digits identify symbols that must not repeat within a row, column, or box." },
      { question: "What should I do when no obvious move remains?", answer: "Recheck candidates and scan for pairs, box-line interactions, or a digit restricted to one row or column. These deductions often reveal a move without guessing." },
    ],
  },
  teenpatti: {
    sections: [
      {
        heading: "Choose a pace that fits the three-card hand",
        paragraphs: [
          "Three cards create sharp swings because a small difference in rank can change the entire showdown. Evaluate the hand category first, then compare the high cards within that category. A pair is useful, but a low pair is not invulnerable when several players remain and the pot is growing.",
          "Blind and seen play change how a player may act and what a call costs in common versions. Decide whether you are playing for information or trying to keep the pot small. A blind move can pressure others, but continuing without a plan can spend the pot quickly on a weak hand.",
          "A common mistake is treating a large bet as proof of a strong hand. Betting may represent strength, but it can also be a bluff or an attempt to narrow the field. Consider the player's previous actions, the number of players still in, and the cost of continuing before deciding to call.",
        ],
      },
      {
        heading: "Manage the pot and understand local rules",
        paragraphs: [
          "The boot seeds the pot, and each additional action affects the amount at risk. In free play, treat chips as scorekeeping only and set a personal limit on how long you want a round to continue. The aim is to learn hand comparison and timing, not to chase an imagined real-world return.",
          "Teen Patti rules vary in hand ranking details, side-show eligibility, blind/seen stake relationships, and whether a player may request a show at any time. Some tables use jokers or special wild cards. Read the on-screen rules so that a familiar term does not lead you to expect an action this version does not support.",
          "A useful practice method is to predict the hand category before a showdown, then compare your prediction with the revealed cards. This builds realistic expectations about how often a pair or high card can win. Review decisions separately from results because one lucky win does not prove that a risky call was sound.",
        ],
      },
    ],
    faqs: [
      { question: "Is a blind hand automatically weaker?", answer: "No. Blind and seen describe how a player participates under the table's rules, not the actual strength of their cards. A blind player can still hold a strong hand." },
      { question: "When should I request a show?", answer: "A show can reveal the winner but may have eligibility and cost rules. Use it when the potential information is worth the required amount and the action is allowed by the current table." },
      { question: "Are Teen Patti chips redeemable?", answer: "No. GamesLord provides free-play entertainment only. No real money is wagered or paid out, and any in-game chips have no cash value." },
      { question: "Does every version include a sideshow?", answer: "No. Sideshow rules and who may request one vary. Follow the controls and instructions available in the active game." },
    ],
  },
  uno: {
    sections: [
      {
        heading: "Control color and count the action cards",
        paragraphs: [
          "When you have more than one legal play, think about the color you can support afterward. A number card may preserve a matching action card, while a Wild can move play to your strongest color. Keep track of which colors opponents appear to avoid, especially when a player has only one card left.",
          "Action cards are most useful when their effect changes the order or buys a turn at the right moment. A Skip or Reverse can delay a player close to going out, but saving it too long may leave you with an awkward final card. Consider the number of players and the direction of play before spending the effect.",
          "A common mistake is forgetting the call when you reach one card. Make it part of the play itself: after placing the penultimate card, immediately announce UNO and verify that the interface registers it if required. Also avoid assuming that popular house rules, such as stacking draw cards, are enabled in every version.",
        ],
      },
      {
        heading: "Finish efficiently and settle house rules",
        paragraphs: [
          "When an opponent is down to one card, a color change may be more effective than a large draw penalty if you know they cannot follow the current color. If you have no reliable read, use the action card that removes their next opportunity. Keep your own exit in view so defense does not leave you stuck with several cards.",
          "UNO editions differ on stacking, challenging a Wild Draw Four, jump-in plays, and scoring across multiple rounds. The digital implementation may use a simplified subset. Check its instructions before challenging a move or planning a chain of draw cards; a rule from a family game may not apply to the room.",
          "If a round ends and your hand contains several high-value action cards, note how long you held them. Keeping every special card can protect against a bad color, but it also risks leaving points in your hand. Trade flexibility for a timely finish when the table is moving quickly.",
        ],
      },
    ],
    faqs: [
      { question: "Can I stack Draw Two cards?", answer: "Official standard UNO rules do not allow stacking Draw Two cards, though some house rules do. Follow the behavior specified by the game you are playing." },
      { question: "When should I use a Wild card?", answer: "Use it when changing to a color you can support, when you need to escape a blocked hand, or when stopping a player close to going out is especially valuable." },
      { question: "What if I forget to call UNO?", answer: "In common rules, another player can catch you before the next turn begins and make you draw a penalty. The exact timing and penalty can differ by version." },
      { question: "Can an action card be my final card?", answer: "Many versions allow it, but the game may apply special draw or scoring rules. Check the current implementation's instructions for the final-card behavior." },
    ],
  },
  watersort: {
    sections: [
      {
        heading: "Keep one buffer tube available for the right reason",
        paragraphs: [
          "An empty tube is temporary workspace, not a permanent parking place. Before pouring, ask what color will be exposed at the source and how many matching layers the destination can accept. A move that fills the only buffer with a different color can make the next useful pour impossible.",
          "Work from the top layers inward. Grouping a color can reveal the layer beneath it, but do not complete a tube so early that you lose the only container able to stage another color. When two tubes share a top color, compare their depths and capacities before choosing which one to consolidate.",
          "A common mistake is moving a layer simply because the destination accepts it. The pour is legal, but it may separate a color you need to combine later. Preserve useful contiguous groups and avoid creating isolated single layers unless doing so opens a deeper sequence or frees a valuable space.",
        ],
      },
      {
        heading: "Undo, resets, and the logic of level variations",
        paragraphs: [
          "When stuck, reconstruct the last few pours and identify when all flexible space disappeared. If undo is available, step back to that point and try a different staging order. A restart is also a valid learning tool: the arrangement may be shuffled, but the same capacity and color-matching constraints still apply.",
          "Levels can vary in tube count, empty buffers, color count, and whether connected layers pour together. More colors increase the number of dependencies, while extra empty tubes create breathing room. Read the current game's instructions instead of assuming every Water Sort puzzle has the same tube size or move limit.",
          "A reliable practice approach is to finish one color only when doing so creates more room than it consumes. Keep track of which colors remain buried, and try to expose matching layers before sealing another tube. The aim is to preserve options until the board has fewer mixed colors and fewer competing destinations.",
        ],
      },
    ],
    faqs: [
      { question: "Can I pour onto a different color?", answer: "No. In the standard rule, a destination must be empty or have the same color on top, and it must have enough capacity for the pour." },
      { question: "Should I complete a tube as soon as possible?", answer: "Only if completing it leaves enough space to organize the remaining colors. A finished tube helps, but using a buffer too early can reduce your choices." },
      { question: "What should I do when every tube looks blocked?", answer: "Review recent moves and look for a pour that exposes a matching layer or restores an empty buffer. If the puzzle offers undo or restart, use it to test a different ordering." },
      { question: "Do all levels pour multiple matching layers at once?", answer: "Many versions move a connected run of the same top color together, but implementations can differ. Follow the game's visible pour behavior and level instructions." },
    ],
  },
  chess: {
    sections: [
      {
        heading: "Make each move answer a question",
        paragraphs: [
          "Before choosing a move, identify what the opponent's last move changed. Did it attack a piece, open a line toward your king, or create a threat on a square you were using? This quick check prevents many one-move blunders and is more valuable to a beginner than memorizing long opening sequences.",
          "Develop pieces so they work together. Knights and bishops usually become more useful when they leave their starting squares, while rooks need open files and a king needs a safe home. Castling can help with king safety and rook development, but only when the path is legal and the position supports it.",
          "A common mistake is grabbing a pawn because it is available without checking the recapture. Count the attackers and defenders after the move, and ask whether your king remains safe. If a piece is en prise, decide whether to protect it, move it, or use the attack to create a stronger threat elsewhere.",
        ],
      },
      {
        heading: "Turn a game into a learning loop",
        paragraphs: [
          "After a match, revisit the first position where your plan stopped making sense. Find the opponent's threat and compare the candidate moves you considered. You do not need a computer analysis to learn from a simple game; explaining why one move left a piece loose is a useful improvement target for the next session.",
          "Chess has many time controls and opening styles, but casual browser games are best treated as practice for sound decisions. Try a slower pace while learning piece movement, then add a clock when you can consistently check threats. Playing the same opponent again gives you a chance to test a new idea without changing every part of your approach.",
          "When ahead in material, simplify only if the resulting position is still safe. When behind, create practical problems rather than trading everything into a lost ending. Look for active pieces, checks, and threats, but do not sacrifice material without a concrete continuation.",
        ],
      },
    ],
    faqs: [
      { question: "What is the first question to ask before moving?", answer: "Check what the opponent's last move attacks and whether your king or a valuable piece is in danger. Then compare a few legal moves rather than selecting the first attractive one." },
      { question: "Do I need to memorize an opening?", answer: "No. Beginners benefit more from developing pieces, controlling useful central squares, and keeping the king safe. Opening study can come later as you recognize common positions." },
      { question: "Is capturing material always a good move?", answer: "Only if the capture is safe or creates a concrete advantage. Check whether the opponent can recapture and whether your move exposes another piece or your king." },
      { question: "What is the best way to improve after a casual game?", answer: "Review one or two turning points and identify a threat you missed or a piece you left undefended. A specific lesson is easier to apply than trying to fix every part of your play at once." },
    ],
  },
  "tic-tac-toe": {
    sections: [
      {
        heading: "Use every move to prevent a forced loss",
        paragraphs: [
          "Tic-Tac-Toe is small enough to inspect completely. After each move, count the open lines for both players. A row, column, or diagonal with two marks and one empty square is an immediate threat, so winning or blocking that square takes priority over a slower positional idea.",
          "If there is no immediate win to take or threat to block, look for a fork: a square that creates two separate winning threats. Corners and the center can combine into forks, but the opponent may prevent them with a forcing reply. Think one move ahead for both sides instead of assuming your plan will go unanswered.",
          "A common mistake is choosing a side square without checking the center and corners. Edges participate in fewer lines and are often useful only after the main threats are handled. When playing first, corners or the center offer stronger early possibilities; when playing second, respond to the opponent's actual choice rather than following a fixed script.",
        ],
      },
      {
        heading: "Treat the draw as a successful defense",
        paragraphs: [
          "With perfect play, Tic-Tac-Toe ends in a draw. That makes prevention a real objective: if you cannot force a win, choose the move that keeps the opponent from creating a fork and preserves your own chance to block. A draw against a strong player is not a failure; it is the result of sound defense.",
          "Some digital versions let the computer choose a difficulty, swap which mark goes first, or restart quickly. Use a stronger opponent to practice recognizing forks and an easier one to experiment with opening moves. If two people share a device, alternate who starts so that each player experiences the different defensive duties.",
          "A short review after each round is enough: name the first move that created a two-way threat or the moment a block was missed. Because the board has only nine squares, you can often reconstruct the whole line of play and learn a repeatable pattern rather than relying on luck.",
        ],
      },
    ],
    faqs: [
      { question: "Can perfect play guarantee a win?", answer: "No. With optimal choices from both players, Tic-Tac-Toe ends in a draw. A win usually comes from an opponent missing a threat or allowing a fork." },
      { question: "What should I do if the opponent starts in the center?", answer: "Choose a corner and then watch for immediate threats. Do not automatically take an edge; the right response depends on the opponent's next placement." },
      { question: "Why are forks so important?", answer: "A fork creates two different ways to win on the next move. The opponent can block only one square, leaving the other threat open." },
      { question: "Does the player who goes first always win?", answer: "Not against a player who defends perfectly. The first player can force at least a draw, but a guaranteed win requires the other side to make a mistake." },
    ],
  },
  "snakes-and-ladders": {
    sections: [
      {
        heading: "A race shaped by chance and shared turns",
        paragraphs: [
          "Snakes & Ladders is deliberately a luck-driven race: the die determines movement, and ladders or snakes turn a small landing into a large change in position. The useful decision is often about which token to advance when a mode offers multiple tokens, not about controlling a roll that is random.",
          "When playing with several tokens, compare the reward of a ladder with the risk of leaving a piece exposed to a cut. A token near a dangerous snake may be better moved away even when another piece looks closer to the finish. Track the locations of rivals so that you recognize when a landing could send one back to the start.",
          "A common mistake is assuming every version uses the same entry roll, bonus roll, or exact-finish rule. Some traditional sets begin on a different square or do not award an extra turn for certain results. Check the digital game's instructions; those details have a large effect on how long a match lasts and when a token can move.",
        ],
      },
      {
        heading: "Keep the game social and set expectations",
        paragraphs: [
          "Because chance has a strong influence, the game works well as a relaxed group activity. Treat a snake slide as part of the race rather than a personal setback, and let newer players understand the board before starting. A quick explanation of the numbered path helps everyone follow a turn without confusion.",
          "House rules sometimes add safe squares, token cutting, multiple pieces, or different ways to enter and finish. Those rules create different levels of interaction: a single-token race is simple, while multiple tokens give players more choices and more chances to interrupt one another. Agree on a mode before comparing results across sessions.",
          "If you are waiting on a roll to finish, use the turn to notice nearby ladders and snakes rather than counting on the exact number you need. The next roll is uncertain; staying engaged with the whole board makes the shared game more fun and keeps you ready to spot a useful move immediately.",
        ],
      },
    ],
    faqs: [
      { question: "Can strategy guarantee a win?", answer: "No. The die and board transitions create substantial randomness. You can choose among legal tokens in some modes, but you cannot control the next roll." },
      { question: "Do snakes always move a token to the same square?", answer: "The endpoints are fixed within a board layout, but different editions can use different snake and ladder positions. Follow the board shown in the current game." },
      { question: "Why did my opponent return to the start?", answer: "Some versions allow a token to be cut when another player lands on its square. Safe-square rules can limit this, so check the mode's instructions." },
      { question: "Does rolling a six always grant another turn?", answer: "That is a common rule but not universal. The active game's instructions determine whether a six or another result grants a bonus roll." },
    ],
  },
};
