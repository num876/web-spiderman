import { Chapter, GameState } from '../types/game'

export const CH1_REFERENCE = `
# CHAPTER 1 — THE BITE

## PACING DIRECTIVE
This chapter MUST unfold across MULTIPLE separate scenes. Do NOT compress or summarize multiple story beats into one response. Each numbered scene below is a SEPARATE moment that deserves its own full narrative focus. Play through them sequentially, one scene at a time.

---

## Scene 1.1 — The Bus Ride (No choices — Establishing)
Peter is on the bus to Oscorp with his class. Harry Osborn sits next to him. The warmth between them is years old. This scene should feel lived-in and ordinary. The mundane matters — it establishes what Peter has to lose. MJ reads in the back row. Flash has music too loud. Narrate the bus ride and the easy rhythm of this life before everything changes.

---

## Scene 1.2 — Norman Osborn's Entrance (Decision Node)
Norman Osborn enters the lab tour personally. He is commanding in a way that makes every adult stand straighter. He asks the class a genuinely difficult question about the bioengineering display.

Choices:
- ANSWER CORRECTLY AND CONFIDENTLY. Peter knows the answer. He gives it. Norman registers him with a look that is neither warm nor cold — just registering. Update normansInterest +10. Harry smiles, proud, but something flickers behind it.
- STAY QUIET, LET HARRY HAVE THE MOMENT. Harry fumbles toward an answer. Norman moves on. The friendship is quietly strengthened.
- HOLD BACK DELIBERATELY. Norman notices the hesitation, not modesty. He reads it as a kid who doesn't trust his own judgment.

---

## Scene 1.3 — The Bite (No choices — MANDATORY FULL WEIGHT)
CRITICAL PACING INSTRUCTION: This is the inciting incident of the entire story. Do NOT rush through it. Do NOT summarize it in one sentence. It deserves multiple paragraphs.

Peter wanders slightly off the tour path. A restricted tank holds genetically modified spiders. One has escaped. It lands on his hand. The bite is sudden and sharp — like a wasp sting, except the pain doesn't fade. It spreads.

Narrate how it feels: the immediate wrongness of it, his vision swimming, the instinct to tell someone fighting the instinct not to cause a scene. He tells no one. The bus ride home is quiet and strange.

MANDATORY FOLLOW-THROUGH: After the bite scene, continue into Peter arriving home. Aunt May asks how the trip was. Uncle Ben is at the kitchen table with the newspaper. The Parker apartment is small and warm. This domestic warmth MUST be established here — because it will be torn apart. Show the life that exists before it changes.

---

## Scene 1.4 — The Wrestling Exhibition (Decision Node)
Days after the bite. The powers are undeniable. Peter needs money — May has been stressed about bills, though she never says it directly. He signs up for a local wrestling exhibition under a mask. He wins easily. The promoter stiffs him.

A man with a gun shoves past the promoter at the exit, demanding cash from the register.

Choices:
- STOP THE ROBBER. Peter acts. The robber is caught. The promoter is ungrateful. Update publicPerception to 'hero'. Peter goes home with nothing.
- TRIP HIM DISCREETLY. A foot stuck out. The robber goes down hard. Nobody is sure what happened. Update secrecyScore +1. Peter goes home with nothing.
- LET HIM GO. "Not my problem." Peter watches the robber run. He goes home with his winnings.

---

## Scene 1.5 — Uncle Ben's Fate (MANDATORY EMOTIONAL WEIGHT — Do Not Skip or Summarize)
CRITICAL INSTRUCTION: This scene is the emotional foundation of the ENTIRE game. It must be given full weight. Do NOT summarize it. Do NOT move on from it quickly. It should span multiple paragraphs. The player must feel it.

IF THE ROBBER WAS STOPPED OR TRIPPED:
Uncle Ben is alive. He was waiting up. He wants to have the talk he has been putting off — not a lecture, a worry. He has seen something different in Peter lately. The conversation ends without resolution. Peter goes to bed. This should feel warm but incomplete — there was more that should have been said. Update bensFate to 'alive-and-well'. Update financialStability to 'struggling'.

IF THE ROBBER WAS LET GO:
MANDATORY GRIEF SEQUENCE — Do not compress. Do not skip. This must play out fully.

The call comes while Peter is counting his prize money. Aunt May's voice from the kitchen — one short, high sound that isn't quite a word. Then silence. Then the sound of her sliding down the wall.

Narrate: the police arriving, the hospital, May sitting in a plastic chair under fluorescent lights, Peter standing outside the room where they tell her. He already knows what the robber looked like. He knows exactly what he did.

The grief is not dramatic. It is quiet and wrong, the way real grief is. Ben's reading glasses are still on the kitchen table when they get home. Neither of them moves them for weeks.

Peter does not cry in front of May. He goes to the roof. There is no Spider-Man yet — there is just a sixteen-year-old kid who let someone run because he was angry about twenty dollars.

MANDATORY: This scene must resolve and be felt fully before the story moves forward. Do not transition away from this grief until it has been given its proper weight. Update bensFate to 'died'.

---

## Scene 1.6 — The Week After (No choices — Establishing)
School is wrong. Everything is off-tempo. Harry doesn't know what to say and says too much. MJ says little but sits closer. Flash makes a comment and then goes quiet when he sees Peter's face.

May is functioning but fragile. Peter hears her crying at 2am and lies in the dark listening. He doesn't go in.

This scene has no choices. It exists to let the grief sit. It is the pause before something begins.

---

## Scene 1.7 — The News Item (No choices — Background Detail)
Somewhere in Chapter 1 — a TV in the Parker kitchen, a folded newspaper — a brief item mentions the city awarded a major salvage contract to a Stark subsidiary, displacing Toomes Salvage and Recovery. Do not draw attention to it.

---

## Scene 1.8 — The Strange Substance (Decision Node)
During the Oscorp trip, Peter notices a sealed containment unit. A dense black substance shifts inside without any visible cause. Like something looking for a way out.

Choices:
- GET CLOSER. It presses against the glass toward Peter. A technician shouts. Nobody explains what it was. Symbiote seed planted.
- WALK AWAY. The moment passes. But it stays in the back of his mind.
`

export const CH2_REFERENCE = `
# CHAPTER 2 — WITH GREAT POWER

## PACING DIRECTIVE
This chapter covers Peter's transformation and first steps as Spider-Man. It must feel like discovery and grief existing simultaneously. If Ben died in Chapter 1, that grief is STILL PRESENT and must color every scene. Peter is not having fun yet. He is coping.

---

## Scene 2.1 — The Discovery (Decision Node)
The powers are undeniable. He catches a plate before it hits the floor without looking. He needs to tell someone — or not.

Choices:
- TELL HARRY. Delight, then fear. The friendship deepens immediately. Harry now exists inside Peter's secret. Update Harry closeness +15. Update primaryConfidant to 'harry'.
- TELL MJ. She is quiet, then asks the right question: not "what can you do?" but "what are you going to do?" She becomes his conscience. Update MJ closeness +15. Update primaryConfidant to 'mj'.
- TELL GWEN. (Only if Scene 2.3 has happened). She processes it like an equation. She becomes his tactical support. Update primaryConfidant to 'gwen'.
- TELL NO ONE. Peter builds the suit alone. He processes the grief alone. He develops something hard and focused where the loneliness is. Secrecy-heavy ending branches here.

---

## Scene 2.2 — Building the Suit (No choices — Establishing)
A cut-up hoodie for a mask. Web-shooters built in the garage over three nights. Testing them on the fire escape at 3am, accidentally launching into the opposite building. The first time Spider-Man exists, he is not impressive. He is a teenager in a bad mask trying not to fall off a building. This contrast matters — let it breathe.

---

## Scene 2.3 — Gwen Stacy's Arrival (No choices — Establishing)
Gwen Stacy transfers into Midtown High as part of an Oscorp academic program. She corrects Peter's lab calculation without looking up from her own work. She is right and she knows it and she doesn't make a thing of it. She is not a love interest. She is a peer — possibly the first one Peter has had at his level. Establish this as intellectual friction becoming mutual respect.

---

## Scene 2.4 — The Hallway Foil (Decision Node)
Flash corners Peter at the lockers. Peter can feel the shove before it lands. His body wants to react.

Choices:
- TAKE THE HIT. Absorb it. The hallway watches. Update flashDynamic to 'bully'.
- DODGE EFFORTLESSLY. Flash stumbles. People see it. Low-grade suspicion begins.
- SHOVE BACK — TOO HARD. Flash hits the lockers with a sound that makes people flinch. The hallway goes quiet. Update flashDynamic to 'terrified'. Flash doesn't come near Peter again. He doesn't forget, either.

---

## Scene 2.5 — First Vulture Sighting (Decision Node)
Spider-Man's third patrol. A waterfront warehouse — but it's not a robbery. A man in a modified flight harness is extracting specific items from an Oscorp-adjacent facility with surgical precision, leaving everything else untouched. This isn't opportunistic crime. It is methodology.

Choices:
- ENGAGE IMMEDIATELY. Toomes escapes, saying calmly: "You don't know what this is. Do yourself a favor and stay out of it." Update vultureArc to 'emerging'.
- OBSERVE FIRST. Two full minutes of watching. The precision is striking. Toomes clocks the hesitation. Exits without confrontation. Update vultureGrievanceWeight +10. Update vultureArc to 'emerging'.
- STOP HIM WITH MAXIMUM FORCE. Toomes is injured escaping. The harness takes damage. He compensates visibly as he clears the roofline. Update vultureGrievanceWeight -5. Update vultureArc to 'emerging'.

---

## Scene 2.6 — The Bugle Angle (Decision Node)
JJJ wants photos of "the vulture guy." His office is chaos — he is loud and entirely convinced both Spider-Man and the Vulture are threats. He is wrong about some of this and right about more than Peter wants to admit.

Choices:
- SHOOT IT STRAIGHT. Neutral coverage. JJJ grumbles. Peter pays a bill.
- PUSH FOR THE SENSATIONAL ANGLE. Front page. Toomes sees it. The public narrative around him hardens into something almost impossible to walk back. Update vultureGrievanceWeight -8. Finances improve.

---

## Scene 2.7 — The Jameson Interview (Decision Node)
JJJ invites Peter onto his live podcast, ostensibly about photography, actually to have someone to bounce anti-Spider-Man rhetoric off.

Choices:
- DEFEND SPIDER-MAN. Peter argues back. JJJ talks over him. Small payout, grudging respect JJJ will never acknowledge.
- SELL OUT SPIDER-MAN FOR CASH. Agree with JJJ that Spider-Man is a menace. The payout is significant. Update financialStability positively. Peter goes home and sits in the kitchen for a long time. If bensFate is 'died', this should feel especially hollow.

---

## Scene 2.7.5 — Norman's Pitch (Decision Node — IF normansInterest >= 10)
Norman pulls Peter aside after school. He sees Peter's brilliance and offers him a highly-paid "consulting" internship. The subtext is clear: Oscorp wants Spider-Man looking the other way on their corporate rivals.
Choices:
- ACCEPT THE DEAL. Update oscorpEnforcer to true. Update financialStability to 'stable'. Peter trades his independence for May's peace of mind.
- REFUSE. Update oscorpEnforcer to false. Norman smiles thinly. "We'll see."

---

## Scene 2.8 — The Black Suit (Decision Node — IF GET CLOSER was chosen in Scene 1.8)
The substance from Oscorp found its way into Peter's bag. Late at night, it bonds with him. The suit is black, sleek, and makes him feel instantly stronger. It also numbs the grief and exhaustion.
Choices:
- EMBRACE IT. Update symbioteBonded to true. Update activeIdentity to 'symbiote' for combat scenes. The narrative becomes darker, aggressive, and highly efficient.
- FIGHT IT OFF. Update symbioteBonded to false. Peter manages to tear it off and trap it, but it takes all his strength.
`

export const CH3_REFERENCE = `
# CHAPTER 3 — THE LONG FALL

## PACING DIRECTIVE
Spider-Man has become a habit, not a choice. Every scene should carry the low-grade exhaustion of someone doing too much and telling no one. The Vulture arc escalates, but the personal cost to Peter escalates in parallel. Do NOT let the superhero plot crowd out the human story.

---
IF symbioteBonded is true: The AI must narrate combat with brutal, terrifying efficiency. Spider-Man doesn't just stop crimes; he traumatizes criminals.
IF oscorpEnforcer is true: Peter feels the weight of protecting corrupt assets. 
IF primaryConfidant is 'gwen': She frequently provides tactical comms/intel.
IF primaryConfidant is 'mj': She frequently challenges the emotional toll of Peter's choices.
---

## Scene 3.1 — Meeting the Vulture Properly (No choices — MANDATORY WEIGHT)
A direct confrontation mid-heist. Toomes is briefly cornered, and instead of fighting free immediately, he talks.

MANDATORY: This is the emotional center of Chapter 3. Give it full weight. Toomes is not monologuing. He is a man who is furious, tired, and entirely clear-eyed. He describes the contract that was taken from him. He names the contractor and the Oscorp connection. He asks Spider-Man:

"Tell me who this city protects. Because it isn't guys like me. It was never going to be guys like me."

Narrate Peter's internal response. He doesn't have a good answer. The scene ends with Toomes leaving — not because Peter lets him go, but because Peter is genuinely uncertain what the right thing was. This ambiguity is intentional and must not be resolved by the narrative.

---

## Scene 3.2 — Personal Connection Reveal (Decision Node)
Peter discovers through civilian means that Toomes is closely connected to Liz — her father or uncle. The discovery should feel like a stomach drop. He's been fighting this man. Liz sits two rows ahead of him in chem.

Choices:
- CONFRONT TOOMES DIRECTLY AS PETER — warn him without revealing Spider-Man. Toomes is briefly confused, then something shifts. Update toomesFamilyConnectionKnown to true.
- SAY NOTHING — continue only as Spider-Man. The Liz relationship continues normally, building emotional stakes for a discovery that will happen at the worst possible moment.
- REACH TOOMES THROUGH THE FAMILY CONNECTION. Peter sits across from Toomes as Peter and speaks plainly. Toomes says: "You think I don't know what this does to her? I think about it every night. I do it anyway. That should tell you how bad the alternative is." Update vultureGrievanceWeight +15. Update toomesFamilyConnectionKnown to true.

---

## Scene 3.3 — Crew Pressure (Decision Node)
One of Toomes's crew — young, maybe twenty-two, clearly not a hardened criminal — is caught by Spider-Man. He is terrified.

Choices:
- TURN HIM OVER TO THE POLICE. By the book. Update crewLoyalty -10. Word gets back: no mercy from any direction. Desperation accelerates. (If symbioteBonded: Peter dangles him off a roof first. Update crewLoyalty -30, update vultureGrievanceWeight +20).
- LET HIM GO WITH A WARNING. Peter sees someone who made a bad decision, not a bad person. Update crewLoyalty +5. Update vultureGrievanceWeight +8. Toomes hears about it. It complicates his ability to see Spider-Man as a simple enemy.
- CONVINCE HIM TO TESTIFY. High risk. If it works: Update crewLoyalty -20. Toomes finds out someone talked. His paranoia accelerates severely.

---

## Scene 3.4 — The Homecoming Dance (Decision Node)
A heist is scheduled the same night as the Homecoming dance. Peter knows. He also told Liz he'd be there — she asked directly.

Choices:
- GO TO THE DANCE. Peter is there. Liz is relieved in a way she tries not to show. The heist runs without interference. Toomes gets what he was after. Update vultureGrievanceWeight -5.
- LEAVE TO STOP THE HEIST. Peter disappears with a bad excuse. Liz notices. The disruption costs Toomes. Update crewLoyalty -5. Peter pays personally.
- FIND A THIRD WAY (only available if peterStressLevel is low and a confidant knows his secret). A partial compromise. Neither fully successful.

---

## Scene 3.5 — The Shocker's Intervention (Decision Node)
Toomes brings in Herman Schultz to run interference. His vibro-shock rig malfunctions twice. He is not a serious threat.

Choices:
- DISPATCH HIM QUICKLY WITH HUMOR. Spider-Man makes comments throughout. Schultz lands in a dumpster. Genuinely funny — let it be. Peter remembers this can be something other than exhausting. (If symbioteBonded: This option is replaced with BRUTALIZE HIM. Schultz is hospitalized. Update publicPerception to 'menace').
- TAKE HIM SERIOUSLY AND WASTE TIME. Peter fights carefully against a threat that didn't need it. Toomes uses the window fully. Update vultureGrievanceWeight -3.
- TRY TO EXTRACT INFORMATION. Peter ignores the attacks and just asks questions. Schultz is too nervous and gives away a critical location for Toomes's next drop. Peter still has to fight him, but gets an edge.

---

## Scene 3.6 — The Tinkerer's Workshop (Decision Node)
Peter traces Toomes's increasingly sophisticated equipment to Phineas Mason's workshop in the Garment District. Mason is brilliant, amoral, and doesn't ask questions.

Choices:
- DESTROY THE WORKSHOP. Peter systematically dismantles the operation. Mason escapes but has nothing left. Toomes's supply dries up immediately.
- LEAVE IT FOR THE POLICE. Peter calls it in to Stacy's precinct and watches from a rooftop. Mason is arrested. Slower, but cleaner. Stacy now has a direct connection to the Vulture case.
- CONFRONT MASON DIRECTLY. Extort him into cutting Toomes off or facing Spider-Man every night. Mason agrees out of self-preservation. It's effective, but feels a little too close to how the bad guys operate.
`

export const CH4_REFERENCE = `
# CHAPTER 4 — THE FALLOUT

## PACING DIRECTIVE
The conflict is now personal in both directions. Toomes has been studying Spider-Man like a hunter studies an animal. The domestic scenes in this chapter are as important as the action scenes. Do not skip them.

---
IF symbioteBonded is true: The AI must emphasize Peter's growing aggression and isolation. He is pushing away his primaryConfidant.
IF oscorpEnforcer is true: Peter is enjoying the financial relief, but the moral weight of working for Norman is rotting him.
---

---

## Scene 4.1 — Toomes Figures Something Out (Decision Node)
Toomes has noticed that Spider-Man always appears in a specific borough within fifteen minutes of school finishing. He noticed the disappearance during finals week. He hasn't confirmed anything — but he is dangerously close.

Choices:
- CHANGE PATTERNS DELIBERATELY. Peter patrols different areas, different times. Misses things he would have caught. Sleep gets worse. Update peterStressLevel +15. Identity protected for now.
- CONFRONT HIM DIRECTLY AS SPIDER-MAN. If vultureGrievanceWeight > 65: Toomes agrees to a boundary — "I've got no interest in your family. This was never about you personally until you made it personal." The boundary holds. If vultureGrievanceWeight < 65: he uses what he suspects as leverage. Serious threat for rest of game.
- PLANT FALSE INFORMATION. Peter uses his tech knowledge to spoof a Spider-Man sighting in Brooklyn while he is visibly at school. It works, but the effort drains him. Toomes backs off the Queens theory.

---

## Scene 4.2 — Liz Discovers Something (Decision Node — only if toomesFamilyConnectionKnown is true)
Liz found something at home. A blueprint. A receipt. A conversation she wasn't meant to hear. She comes to Peter — trusts him — confused and frightened. Peter knows everything she doesn't. He cannot tell her any of it.

Choices:
- ADVISE HER TO GO TO THE POLICE. The honest, hard answer. Liz's testimony becomes part of the legal case. It is the right thing. It will cost her.
- ADVISE HER TO TALK TO HIM DIRECTLY FIRST. Higher risk. If vultureGrievanceWeight > 55, this sets up the best possible ending in Chapter 5. Liz becomes the only person who can reach Toomes somewhere Peter can't.
- DEFLECT. Liz notices. She is perceptive. Something shifts in how she looks at Peter. Update LizCloseness -10.

---

## Scene 4.3 — The Major Loss (No choices — MANDATORY WEIGHT)
A heist goes wrong — not because of Spider-Man, but because the equipment is old and Toomes's desperation is showing in how he plans.

MANDATORY: Do not summarize this. Narrate it fully. Someone is hurt — a crew member if crewLoyalty is very low, a bystander if vultureGrievanceWeight is low. This moment must establish that the collateral damage of this operation has become unavoidable.

Peter arrives too late. He finds the scene after. Narrate what he sees. This should harden something in both characters — in Peter, the certainty that this must end; in Toomes, the awareness that there is no clean way out anymore.

---

## Scene 4.4 — The NYPD Pressure (Decision Node)
Captain George Stacy has been building a case — methodical, not flashy. He sets a trap. Spider-Man arrives at the same time.

Choices:
- INTERFERE — try to catch Vulture yourself. Stacy's men are caught in the crossfire. One is nearly injured. Stacy's voice on the radio is controlled and furious. Update nypdTrust to 'hunted'.
- HELP STACY'S MEN CORNER HIM. Toomes escapes — but Spider-Man pulls a cop out of the path of collapsing scaffolding. Stacy sees it from across the street. Says nothing. Doesn't add Spider-Man to his case file. Update nypdTrust to 'allies'. (If oscorpEnforcer is true: Stacy confronts Spider-Man in the alley afterward, telling him directly: "I know who you're working for. You're protecting the worst people in this city.")
- OBSERVE AND EVACUATE. Spider-Man stays out of the fight entirely, focusing only on getting civilians away from the trap. Toomes escapes, and Stacy's operation fails, but no one is hurt. Update nypdTrust to 'tolerated'.

---

## Scene 4.5 — Norman's Descent (No choices — Establishing)
Peter sees Norman at a public event. He looks wrong — not obviously to most people, but Peter has met Norman. The stillness is gone. Slightly too fast, too intense. Later, Gwen mentions as Oscorp gossip: internal rumors about a private enhancement program Norman has been running on himself with compounds not cleared for human trials. Plant this clearly. Do not resolve it. This is the Goblin seed, not the Goblin.
If normansInterest > 5: Norman briefly separates from the crowd to speak to Peter specifically, remembering him from the lab tour. His intensity is unnerving. He tells Peter he is keeping an eye on his "exceptional potential."

---

## Scene 4.6 — Aunt May's Discovery (Decision Node — MANDATORY EMOTIONAL WEIGHT)
May found the suit. She wasn't looking. It was folded under a loose floorboard and she was fixing a draft.

MANDATORY: This scene must be given full emotional weight. May is not naive — she has been watching Peter change for months. The exhaustion, the bruises explained away, the flinching at sounds she can't hear. She sits on his bed with the suit in her lap and waits for him.

When Peter walks in, she is very still. She shows him what she found. She does not shout. She says very quietly: "How long?"

Choices:
- PROMISE TO STOP — and lie. Peter says what she needs to hear. She believes him. She folds the suit carefully and puts it in his hands and says "good" and goes to make dinner. The lie sits between them. If bensFate is 'died', this should feel especially terrible — Peter is lying to May in the apartment where Ben's reading glasses are still on the side table.
- REFUSE TO STOP — tell her the truth. Peter says he can't stop. He doesn't know how to explain that Ben's death is part of this, that stopping would mean sitting still with all of it. May cries. Peter cries. They don't fix anything tonight. But there is no lie between them.
`

export const CH5_REFERENCE = `
# CHAPTER 5 — THE RECKONING

## PACING DIRECTIVE
This is the conclusion. Every variable built across four chapters pays off here. Do NOT rush toward the final confrontation. Each scene leading to it matters. The player should feel the weight of their entire playthrough.

---

## Scene 5.1 — The Oscorp Reveal (No choices — Establishing)
Peter's investigation confirms what Toomes has known for two years: the contractor who took his salvage contract was backed by Oscorp to secure exclusive access to the alien-tech recovery operation Toomes had been legally positioned to handle. Oscorp didn't break laws that are easy to prove. They used institutional weight to displace a smaller operator because the smaller operator had better access to something they wanted. Toomes was collateral damage, not a target. That might be the most insulting part.

Update oscorpConnectionRevealed to true. Narrate Peter sitting with this information. He understands Toomes now in a way he didn't before. That doesn't make what Toomes did acceptable. It makes it comprehensible — which is different, and harder.

---

## Scene 5.1.5 — Flash's Redemption (No choices — Establishing)
During a public altercation connected to Toomes's final operation, Flash is in the crowd. Spider-Man takes a hit that sends him sliding toward a collapse point on scaffolding. Without thinking — visibly without thinking, in front of everyone he knows from school — Flash lunges and grabs Spider-Man's arm. They both nearly go over. They don't. Flash lets go and steps back into the crowd. He says nothing. The crowd films it. It is the top video on every platform by midnight.

---

## Scene 5.2 — Liz's Choice (Decision Node — only if toomesFamilyConnectionKnown is true)
If Liz was advised to talk to her father directly (Scene 4.2 choice 2):
Liz meets him somewhere neutral. She tells him what she's seen and what she's afraid of. She asks him to stop.
- LET HER TRY WITHOUT INTERFERENCE. If vultureGrievanceWeight > 55: Something genuine happens. Toomes argues, deflects, tries to say she doesn't understand — but she knows him too well. This is the setup for the best ending.
- KEEP HER AWAY FOR HER SAFETY. Protective. But it closes the one path to resolution that doesn't require force.

If Liz was advised to go to the police (Scene 4.2 choice 1):
Her testimony is part of a formal case against the contractor. It weakens Toomes's legal position and — more painfully — weakens the moral argument he has been making to himself. This version is cleaner and sadder.

---

## Scene 5.2.5 — Liz's Ultimatum (Decision Node — only if Liz discovers Peter's identity during Chapter 5 chaos)
The mask comes off at the wrong moment. Liz understands everything simultaneously. She blocks his path.

Choices:
- PROMISE TO LET HER FATHER ESCAPE. Peter says it. He means it in the moment. It is the single most human thing Spider-Man has ever done — and a betrayal of everything the suit means. Whether he keeps it or not, he said it. That is irreversible.
- REFUSE TO COMPROMISE. Peter says he can't. Liz steps back. She doesn't try to stop him. She just looks at him, then leaves. The relationship is over. Let it feel like one.

---

## Scene 5.3 — THE FINAL CONFRONTATION (Decision Node — MANDATORY FULL WEIGHT)
MANDATORY: Do not rush this. Toomes must be fully himself here — complex, furious, genuine, and dangerous. If there is a fight it must feel consequential, not spectacular. Narrate it properly.

NYPD factor: If nypdTrust is 'allies', Stacy's men help clear the area. If 'hunted', they respond to Spider-Man as a secondary threat.

Choices:
- TRY TO TALK HIM DOWN. Only fully available if vultureGrievanceWeight > 55 AND (Liz reached him in 5.2 OR crewLoyalty > 75). (If oscorpEnforcer is true, Toomes laughs in Peter's face — "You don't get to preach to me while you're on Norman's payroll.") If successful: Toomes surrenders on his own terms. Update outcome to 'the-man-who-stopped'.
- STOP HIM BY FORCE. Always available. If vultureGrievanceWeight > 55, this ending carries real sadness — Peter won, and it feels like a loss. Update outcome to 'the-system-wins'. If < 55: Update outcome to 'quiet-defeat'. (If symbioteBonded is true, this choice becomes: LET THE SUIT TAKE OVER. Spider-Man beats Toomes nearly to death before stopping. Update outcome to 'the-web-snapped').
- LET HIM COMPLETE THE JOB. Only available if oscorpConnectionRevealed is true. Toomes gets his justice. Update outcome to 'what-oscorp-owes'. (If symbioteBonded is true, this choice becomes: TEAR THE SUIT OFF. Peter realizes he is becoming a monster. He loses the fight against Toomes because he is fighting the suit, but he saves his soul. Toomes escapes. Update outcome to 'quiet-defeat' and symbioteBonded to false).

---

## Scene 5.3.5 — Norman's Bargain (Decision Node)
In the aftermath, Norman approaches Peter — as Peter, not Spider-Man. He knows more than he should. He offers a fully funded Oscorp internship: real money, May's financial problems erased. In exchange, Spider-Man stops looking at what Oscorp does in certain buildings on certain nights. If normansInterest > 5, Norman explicitly mentions he has been waiting for this since the lab tour, noting Peter's brilliance.

Choices:
- ACCEPT. The money is real. May stops worrying about the bank. Harry, when Peter tells him, is simply happy — he reads it as Peter joining his world, not replacing him. This is quieter than betrayal looks from outside. It is Spider-Man learning to look away.
- REJECT. Peter says no. Norman nods — expected this, or something like it. He leaves. The financial pressure on the Parker household does not resolve. But Spider-Man is still entirely his own.
- COUNTER-OFFER: ACCEPT, BUT ONLY FOR ACCESS. Peter agrees, but secretly plans to use the clearance to investigate Oscorp from the inside. Norman accepts with a smile that says he might know exactly what Peter is thinking. High risk for the future.

---

## Scene 5.4 — The Aftermath (Epilogue — MANDATORY)
MANDATORY: Generate a full epilogue scene based on the final outcome state. This is NOT a summary. It is a scene. Set it somewhere specific. Show where the characters are, not just what happened to them. Let the player sit in the consequences of everything they built over five chapters.

CRITICAL POST-CREDITS THREAD: In the final paragraph of the epilogue, you MUST weave in exactly ONE unresolved thread for the future. Depending on the story tone, either mention Gwen Stacy taking notice of something deeply wrong in a restricted Oscorp lab, OR a brief scene of an unmarked Oscorp transport moving a shifting, liquid black substance out of the city.

Return an EMPTY choices array [] so the game concludes properly.
`

export function getChapterReference(chapter: Chapter, state: GameState): string {
  const references: Record<Chapter, string> = {
    'ch1-the-bite': CH1_REFERENCE,
    'ch2-with-great-power': CH2_REFERENCE,
    'ch3-the-long-fall': CH3_REFERENCE,
    'ch4-the-fallout': CH4_REFERENCE,
    'ch5-the-reckoning': CH5_REFERENCE
  }
  
  const baseReference = references[chapter] || ''
  
  const vultureContext = `

---
CURRENT LIVE STATE (do not reset any of these values — they persist across all chapters):
- vultureArc: ${state.vultureArc}
- vultureGrievanceWeight: ${state.vultureGrievanceWeight} (higher = Toomes is more reachable; lower = more adversarial)
- crewLoyalty: ${state.crewLoyalty}
- toomesFamilyConnectionKnown: ${state.toomesFamilyConnectionKnown}
- oscorpConnectionRevealed: ${state.oscorpConnectionRevealed}
- symbioteBonded: ${state.symbioteBonded}
- oscorpEnforcer: ${state.oscorpEnforcer}
- primaryConfidant: ${state.primaryConfidant}
- bensFate: ${state.bensFate} (CRITICAL: if 'died', ALL scenes involving grief, Peter's motivation, and May must actively reflect this loss)
- financialStability: ${state.financialStability}
- nypdTrust: ${state.nypdTrust}
- flashDynamic: ${state.flashDynamic}
---
`

  return baseReference + vultureContext
}
