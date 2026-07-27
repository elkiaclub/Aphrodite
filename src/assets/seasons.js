import { s1markers } from './s1markers'
import { s2markers } from './s2markers'
import { s3markers } from './s3markers'
import { s4markers } from './s4markers'
import { s5markers } from './s5markers'
import { s6markers } from './s6markers'

// TODO: Add start & end dates for each season
export const seasons = [
  // TODO: unfuck renders
  // {
  //   name: 'Season 1',
  //   worldDownloadUrl: 'https://mega.nz/file/LsczlYKR#MdStrFRgQWj43KppPFYxlg4i4ir5O1TX0WGwnIWUYJ4', // partial due to data corruption
  //   dataUrl: '//olympus.elkia.club/s1mapData/web/data/',
  //   locations: s1markers,
  // },
  // {
  //   name: 'Season 2',
  //   worldDownloadUrl: 'https://mega.nz/file/agMyTAgC#hUBXWbejh2Cv-hnSsPyldX6F3BuDzpPt9iKL-91Kerc',
  //   // dataUrl: '//olympus.elkia.club/s2mapData/web/data/',
  //   // locations: s2markers,
  // },
  // {
  //   name: 'Season 3',
  //   worldDownloadUrl: 'https://mega.nz/file/Ko0RgJCa#cssJoFqgLXr2JmWuMEsBKv0mGvoGBWSGAJNRJYNWAqI',
  //   dataUrl: '//olympus.elkia.club/s3mapData/web/data/',
  //   locations: s3markers,
  // },
  // {
  //   name: 'Season 4',
  //   date: { end: 'June 22nd 2020' },
  //   worldDownloadUrl: 'https://mega.nz/file/mgdiXIBZ#UkccTCVuTU0b-pKLFfBS9TTP8pTZd_ZdpJrnsDVt5t4',
  //   dataUrl: 'https://olympus.elkia.club/s4mapData/web/data/',
  //   locations: s4markers,
  // },
  // {
  //   name: 'Season 5',
  //   date: { start: 'June 24th 2020', end: 'June 11th 2021' },
  //   worldDownloadUrl: 'https://mega.nz/file/VcMwnLIb#2FaWJ-92DKC8fnhW0t7ALBhoU-IRk2BGbrIVYIfTmGM',
  //   dataUrl: 'https://olympus.elkia.club/s5mapData/web/data/',
  //   locations: s5markers,
  // },
  // {
  //   name: 'Season 6',
  //   date: { start: 'June 11th 2021', end: 'December 3rd 2021' },
  //   // description: 'Uses a custom preset for wild floating islands that presented a very challenging terrain.',
  //   worldDownloadUrl: 'https://mega.nz/file/II1W0ApR#Z8CfaunLHqlriJl_QuBznZRm8Dfn84U5mq7i3f95Yps',
  //   dataUrl: 'https://olympus.elkia.club/s6mapData/web/data/',
  //   locations: s6markers,
  // },
  // {
  //   name: 'Season 7',
  //   worldDownloadUrl: 'https://mega.nz/file/EslQAYRB#x5L9CgjeOd4pnfqSzW7sLPUVFeTrGB3FY1bXW1W-yVQ' // open in 1.19 not later
  //   date: { start: 'December 3rd 2021', end:'June 7th, 2023' },
  // }
  {
    name: 'Season 8',
    dataUrl: "https://olympus.elkia.club/s6mapData/web/data/",
    date: { start: 'June 9th, 2023', end: 'September 9th, 2025' },
    locations: s5markers,
  }
]
