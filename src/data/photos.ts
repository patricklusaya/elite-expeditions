import type { ImageMetadata } from 'astro'
import arrivalBus from '../assets/photos/arrival-bus.jpg'
import arrivalTeam from '../assets/photos/arrival-team.jpg'
import uhuruPeak from '../assets/photos/uhuru-peak.jpg'
import barrancoCamp from '../assets/photos/barranco-camp.jpg'
import certificates from '../assets/photos/certificates.jpg'
import lavaTower from '../assets/photos/lava-tower.jpg'
import lavaTowerSign from '../assets/photos/lava-tower-sign.jpg'
import machameGate from '../assets/photos/machame-gate.jpg'
import machameCamp from '../assets/photos/machame-camp.jpg'
import mwekaCamp from '../assets/photos/mweka-camp.jpg'

export interface Photo {
  src: ImageMetadata
  alt: string
  /** CSS object-position, used when the photo is cropped. */
  pos?: string
}

export const PHOTOS = {
  uhuruPeak: { src: uhuruPeak, alt: 'Climbers celebrating at the Uhuru Peak summit sign, 5,895 m', pos: '50% 30%' },
  lavaTower: { src: lavaTower, alt: 'A climbing group beneath the volcanic plug of Lava Tower', pos: '50% 60%' },
  lavaTowerSign: { src: lavaTowerSign, alt: 'Climbers at the Lava Tower Camp sign at 4,630 m', pos: '50% 55%' },
  barrancoCamp: { src: barrancoCamp, alt: 'Climbers at the Barranco Camp sign above the clouds', pos: '50% 45%' },
  machameGate: { src: machameGate, alt: 'Two climbers at Machame Gate in the rainforest', pos: '50% 45%' },
  machameCamp: { src: machameCamp, alt: 'Climbers resting at Machame Camp in the mist', pos: '50% 60%' },
  mwekaCamp: { src: mwekaCamp, alt: 'A group at the Mweka Camp sign on the descent', pos: '50% 45%' },
  arrivalTeam: { src: arrivalTeam, alt: 'Climbers and their guide by the expedition vehicle before the climb', pos: '50% 55%' },
  arrivalBus: { src: arrivalBus, alt: 'Climbers and crew smiling on the transfer bus to the gate', pos: '50% 50%' },
  certificates: { src: certificates, alt: 'Climbers holding their summit certificates at the gate', pos: '50% 50%' },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS

/** Gallery order used on the home and about pages. */
export const GALLERY: PhotoKey[] = [
  'uhuruPeak',
  'lavaTower',
  'barrancoCamp',
  'machameGate',
  'certificates',
  'lavaTowerSign',
  'machameCamp',
  'arrivalBus',
  'mwekaCamp',
  'arrivalTeam',
]
