export type ActiveIdentity = 'peter' | 'spiderman' | 'symbiote'

export interface DecisionLogEntry {
  turn: number
  sceneTitle: string
  choiceLabel: string
  identity: ActiveIdentity
  risk: 'safe' | 'bold' | 'reckless' | 'the-web-snaps'
  chapter: Chapter
}

export interface GameModifiers {
  noSecondChances: boolean
  stacysWatch: boolean
  weightOfBen: boolean
  brokeParker: boolean
  toomesKnows: boolean
}

export type Chapter =
  | 'ch1-the-bite'
  | 'ch2-with-great-power'
  | 'ch3-the-long-fall'
  | 'ch4-the-fallout'
  | 'ch5-the-reckoning'

export type RelationshipStatus = 'close' | 'good' | 'strained' | 'distant' | 'broken' | 'unaware'

export type JuggleCommitment = {
  id: string
  label: string
  dueBy: string
  atRisk: boolean
  consequence: string
}

export interface Person {
  id: string
  name: string
  role: string
  knowsIdentity: boolean
  closeness: number
  status: RelationshipStatus
  lastInteraction: string
  notes: string[]
}

export interface Villain {
  id: string
  name: string
  alias: string
  threatLevel: number
  status: 'unknown' | 'active-threat' | 'defeated' | 'escaped' | 'incarcerated' | 'surrendered-redeemed'
  motivation: string
  personalConnection: string
}

export interface Choice {
  id: string
  label: string
  identity: ActiveIdentity
  risk: 'safe' | 'bold' | 'reckless' | 'the-web-snaps'
  hint?: string
}

export interface GameState {
  sessionId: string
  chapter: Chapter
  activeIdentity: ActiveIdentity
  identitySwitchAvailable: boolean
  turn: number
  date: string
  location: string
  chapterTitle: string
  people: Person[]
  activeVillain: Villain | null
  juggleCommitments: JuggleCommitment[]
  queensReputation: number
  cityFear: number
  bugleSpin: number
  gradesStanding: number
  peterStressLevel: number
  guiltWeight: number
  currentSceneTitle: string
  choices: Choice[]
  gameOver: boolean

  bensFate: 'undecided' | 'alive-and-well' | 'alive-and-wounded' | 'died' | 'stranger-died'
  publicPerception: 'hero' | 'neutral' | 'menace'
  normansInterest: number
  secrecyScore: number
  nypdTrust: 'hunted' | 'tolerated' | 'allies'
  flashDynamic: 'bully' | 'terrified' | 'respectful'
  financialStability: 'stable' | 'struggling' | 'desperate'

  // Vulture Arc Variables
  vultureArc: 'dormant' | 'emerging' | 'escalating' | 'personal' | 'apex-threat'
  vultureGrievanceWeight: number
  crewLoyalty: number
  toomesFamilyConnectionKnown: boolean
  oscorpConnectionRevealed: boolean

  // New Expansion Variables
  symbioteBonded: boolean
  oscorpEnforcer: boolean
  primaryConfidant: 'none' | 'mj' | 'gwen' | 'harry'

  outcome?: 'the-man-who-stopped' | 'the-system-wins' | 'quiet-defeat' | 'what-oscorp-owes' | 'the-web-snapped'

  // Replay & Meta Systems
  decisionLog: DecisionLogEntry[]
  modifiers: GameModifiers
  runNumber: number
}
