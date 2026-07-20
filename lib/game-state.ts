import { GameState } from '../types/game'

export const CH1_INITIAL_STATE: Omit<GameState, 'sessionId'> = {
  chapter: 'ch1-the-bite',
  activeIdentity: 'peter',
  identitySwitchAvailable: false,
  turn: 0,
  date: 'Monday, 3:45 PM',
  location: 'Midtown Science Field Trip — Genetics Lab',
  chapterTitle: 'The Bite',
  people: [
    {
      id: 'may',
      name: 'Aunt May',
      role: 'Aunt / Guardian',
      knowsIdentity: false,
      closeness: 85,
      status: 'close',
      lastInteraction: 'This morning',
      notes: ['Worried Peter is distracted lately. Thinks it might be a girl.']
    },
    {
      id: 'ben',
      name: 'Uncle Ben',
      role: 'Uncle / Guardian',
      knowsIdentity: false,
      closeness: 90,
      status: 'close',
      lastInteraction: 'This morning',
      notes: ['Gave Peter the "with great power" talk last week. Meant every word.']
    },
    {
      id: 'mj',
      name: 'Mary Jane Watson',
      role: 'Classmate',
      knowsIdentity: false,
      closeness: 30,
      status: 'good',
      lastInteraction: 'In class today',
      notes: ['Peter has liked her for years. Has never said anything.']
    },
    {
      id: 'harry',
      name: 'Harry Osborn',
      role: 'Best friend',
      knowsIdentity: false,
      closeness: 70,
      status: 'close',
      lastInteraction: 'Lunch today',
      notes: ["Struggling with his father's expectations. Doesn't talk about it much."]
    },
    {
      id: 'jjj',
      name: 'J. Jonah Jameson',
      role: 'Daily Bugle Editor',
      knowsIdentity: false,
      closeness: 10,
      status: 'unaware',
      lastInteraction: 'Never',
      notes: []
    },
    {
      id: 'liz',
      name: 'Liz Allan',
      role: 'Classmate',
      knowsIdentity: false,
      closeness: 20,
      status: 'good',
      lastInteraction: 'In class today',
      notes: ['Friendly, popular. Secretly dealing with family issues.']
    },
    {
      id: 'flash',
      name: 'Flash Thompson',
      role: 'Classmate / Bully',
      knowsIdentity: false,
      closeness: 0,
      status: 'distant',
      lastInteraction: 'Hallway',
      notes: ['Midtown High jock. Takes his insecurities out on others.']
    },
    {
      id: 'stacy',
      name: 'Captain George Stacy',
      role: 'NYPD Captain',
      knowsIdentity: false,
      closeness: 0,
      status: 'unaware',
      lastInteraction: 'Never',
      notes: ['A principled cop trying to keep the city from tearing itself apart.']
    },
    {
      id: 'toomes',
      name: 'Adrian Toomes',
      role: 'Salvage Engineer',
      knowsIdentity: false,
      closeness: 0,
      status: 'unaware',
      lastInteraction: 'Never',
      notes: ['Owner of Toomes Salvage. Rumored to be facing bankruptcy.']
    },
    {
      id: 'norman',
      name: 'Norman Osborn',
      role: 'Oscorp CEO',
      knowsIdentity: false,
      closeness: 10,
      status: 'distant',
      lastInteraction: 'Never',
      notes: ["Harry's father. Intimidating and ruthless businessman."]
    }
  ],
  activeVillain: null,
  juggleCommitments: [
    {
      id: 'jc1',
      label: 'Chemistry test Friday',
      dueBy: 'Friday',
      atRisk: false,
      consequence: 'Grades standing drops if missed unprepared'
    },
    {
      id: 'jc2',
      label: 'Aunt May wants help with groceries Saturday',
      dueBy: 'Saturday',
      atRisk: false,
      consequence: 'Closeness with May drops if forgotten'
    }
  ],
  queensReputation: 0,
  cityFear: 0,
  bugleSpin: 50,
  gradesStanding: 82,
  peterStressLevel: 15,
  guiltWeight: 0,
  currentSceneTitle: 'The Field Trip',
  choices: [],
  gameOver: false,
  bensFate: 'undecided',
  publicPerception: 'neutral',
  normansInterest: 0,
  secrecyScore: 0,
  nypdTrust: 'tolerated',
  flashDynamic: 'bully',
  financialStability: 'stable',
  vultureArc: 'dormant',
  vultureGrievanceWeight: 65,
  crewLoyalty: 100,
  toomesFamilyConnectionKnown: false,
  oscorpConnectionRevealed: false,
  
  symbioteBonded: false,
  oscorpEnforcer: false,
  primaryConfidant: 'none',

  decisionLog: [],
  modifiers: {
    noSecondChances: false,
    stacysWatch: false,
    weightOfBen: false,
    brokeParker: false,
    toomesKnows: false
  },
  runNumber: 1
}
