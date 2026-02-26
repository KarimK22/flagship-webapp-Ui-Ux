export enum ScoreTrack {
  STAKE = 'stake',
  PLAY = 'play',
  GROW = 'grow',
  TRADE = 'trade',
}

export interface ScoreTrackDefinition {
  id: ScoreTrack
  name: string
  maxPoints: number
  color: string
  description: string
}

export const SCORE_TRACKS: ScoreTrackDefinition[] = [
  {
    id: ScoreTrack.STAKE,
    name: 'Stake',
    maxPoints: 2000,
    color: '#5858F5',
    description: 'Stake more, lock longer',
  },
  {
    id: ScoreTrack.PLAY,
    name: 'Play',
    maxPoints: 875,
    color: '#C95CFF',
    description: 'Show up, spin, complete tasks',
  },
  {
    id: ScoreTrack.GROW,
    name: 'Grow',
    maxPoints: 625,
    color: '#5EB851',
    description: 'Refer friends, stay loyal',
  },
  {
    id: ScoreTrack.TRADE,
    name: 'Trade',
    maxPoints: 500,
    color: '#FF7847',
    description: 'Buy $LINGO, boost your score',
  },
]

export const MAX_TOTAL_SCORE = 4000

export interface UserScoreData {
  tracks: Record<ScoreTrack, number>
  totalScore: number
  rollingAverageDays: number
  lastUpdated: string
}
