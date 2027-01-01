export type Verdict = 'Excellent' | 'Good' | 'Fair' | 'Wet'

export interface Month {
  short: string
  name: string
  /** Approximate rainfall on the southern slopes (mm). */
  rain: number
  verdict: Verdict
  temp: string
  crowds: 'Low' | 'Moderate' | 'High'
  note: string
}

export const MONTHS: Month[] = [
  { short: 'Jan', name: 'January', rain: 60, verdict: 'Excellent', temp: 'Warm days, clear mornings', crowds: 'Moderate', note: 'Warm, mostly dry and often clear. A favourite for snow-capped summit photos.' },
  { short: 'Feb', name: 'February', rain: 65, verdict: 'Excellent', temp: 'The warmest month', crowds: 'Moderate', note: 'Warm and dry with good visibility. Book early for popular dates.' },
  { short: 'Mar', name: 'March', rain: 140, verdict: 'Fair', temp: 'Warm, increasingly humid', crowds: 'Low', note: 'The long rains usually begin late in the month. Quiet trails; Rongai is a good choice.' },
  { short: 'Apr', name: 'April', rain: 330, verdict: 'Wet', temp: 'Mild, wet and misty', crowds: 'Low', note: 'The wettest month. Muddy forest and cloud cover. For experienced hikers who want solitude.' },
  { short: 'May', name: 'May', rain: 230, verdict: 'Wet', temp: 'Cool and wet', crowds: 'Low', note: 'The long rains continue, easing towards the end of the month.' },
  { short: 'Jun', name: 'June', rain: 35, verdict: 'Good', temp: 'Cooler, colder nights', crowds: 'Moderate', note: 'The dry season begins. Cold nights but clear skies and fresh trails.' },
  { short: 'Jul', name: 'July', rain: 20, verdict: 'Excellent', temp: 'Cool and dry', crowds: 'High', note: 'Peak season: dry, stable weather and lively camps. Book well ahead.' },
  { short: 'Aug', name: 'August', rain: 20, verdict: 'Excellent', temp: 'Cool and dry', crowds: 'High', note: 'Dry and clear, the busiest month. Lemosho and the Northern Circuit stay quieter.' },
  { short: 'Sep', name: 'September', rain: 20, verdict: 'Excellent', temp: 'Dry, warming up', crowds: 'High', note: 'Excellent conditions with slightly fewer climbers than July and August.' },
  { short: 'Oct', name: 'October', rain: 40, verdict: 'Good', temp: 'Warm and mostly dry', crowds: 'Moderate', note: 'Good weather with thinning crowds. Occasional afternoon showers late in the month.' },
  { short: 'Nov', name: 'November', rain: 110, verdict: 'Fair', temp: 'Warm, short rains', crowds: 'Low', note: 'The short rains bring afternoon showers. Still very climbable with the right gear.' },
  { short: 'Dec', name: 'December', rain: 80, verdict: 'Good', temp: 'Warm, clearing', crowds: 'Moderate', note: 'Drying out by mid-month. Christmas and New Year summits are popular.' },
]
