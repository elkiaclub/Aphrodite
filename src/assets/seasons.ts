import { s1markers } from './s1markers'
import { s2markers } from './s2markers'
import { s3markers } from './s3markers'
import { s4markers } from './s4markers'
import { s5markers } from './s5markers'
import { s6markers } from './s6markers'
import { s7markers } from './s7markers'
import { s8markers } from './s8markers'
import { s9markers } from './s9markers'

export interface SeasonLocation {
  ign: string
  x: number
  y: number
  z: number
  lore?: string
}

export interface Season {
  name: string
  description?: string
  date?: { start?: string; end?: string }
  worldDownloadUrl?: string
  locations?: SeasonLocation[]
}

export const seasons: Season[] = [
  {
    name: 'Season 1',
    worldDownloadUrl: 'https://mega.nz/file/LsczlYKR#MdStrFRgQWj43KppPFYxlg4i4ir5O1TX0WGwnIWUYJ4', // partial due to data corruption
    //locations: s1markers,
  },
  {
    name: 'Season 2',
    worldDownloadUrl: 'https://mega.nz/file/agMyTAgC#hUBXWbejh2Cv-hnSsPyldX6F3BuDzpPt9iKL-91Kerc',
    //locations: s2markers,
  },
  {
    name: 'Season 3',
    worldDownloadUrl: 'https://mega.nz/file/Ko0RgJCa#cssJoFqgLXr2JmWuMEsBKv0mGvoGBWSGAJNRJYNWAqI',
    //locations: s3markers,
  },
  {
    name: 'Season 4',
    date: { end: 'June 22nd 2020' },
    worldDownloadUrl: 'https://mega.nz/file/mgdiXIBZ#UkccTCVuTU0b-pKLFfBS9TTP8pTZd_ZdpJrnsDVt5t4',
    locations: s4markers,
  },
  {
    name: 'Season 5',
    date: { start: 'June 24th 2020', end: 'June 11th 2021' },
    worldDownloadUrl: 'https://mega.nz/file/VcMwnLIb#2FaWJ-92DKC8fnhW0t7ALBhoU-IRk2BGbrIVYIfTmGM',
    locations: s5markers,
  },
  {
    name: 'Season 6',
    date: { start: 'June 11th 2021', end: 'December 3rd 2021' },
    description: 'Uses a custom preset for wild floating islands that presented a very challenging terrain.',
    worldDownloadUrl: 'https://mega.nz/file/II1W0ApR#Z8CfaunLHqlriJl_QuBznZRm8Dfn84U5mq7i3f95Yps',
    locations: s6markers,
  },
  {
    name: 'Season 7',
    worldDownloadUrl: 'https://mega.nz/file/EslQAYRB#x5L9CgjeOd4pnfqSzW7sLPUVFeTrGB3FY1bXW1W-yVQ', // open in 1.19 not later
    //locations: s7markers,
    date: { start: 'December 3rd 2021', end:'June 7th, 2023' },
  },
  {
    name: 'Season 8',
    worldDownloadUrl: 'https://mega.nz/file/l8NF3KxJ#UJ9XuKvVotgUfL2YENH9X9q0SOJbp2QpXOtophkopUI',
    //locations: s8markers,
    date: { start: 'June 9th, 2023', end: 'September 9th, 2025' },
  },
  {
    name: 'Season 9',
    description: 'Current season, still in progress.',
    locations: s9markers,
    date: { start: 'October 10th, 2025'},
  }
]
