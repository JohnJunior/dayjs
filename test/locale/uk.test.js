import moment from 'moment'
import MockDate from 'mockdate'
import dayjs from '../../src'
import relativeTime from '../../src/plugin/relativeTime'
import weekOfYear from '../../src/plugin/weekOfYear'
import '../../src/locale/uk'

dayjs.extend(relativeTime)
dayjs.extend(weekOfYear)

beforeEach(() => {
  MockDate.set(new Date())
})

afterEach(() => {
  MockDate.reset()
})

it('Format Month with locale function', () => {
  for (let i = 0; i <= 7; i += 1) {
    const dayjsUK = dayjs().locale('uk').add(i, 'day')
    const momentUK = moment().locale('uk').add(i, 'day')
    const testFormat1 = 'DD MMMM YYYY MMM'
    const testFormat2 = 'MMMM'
    const testFormat3 = 'MMM'
    expect(dayjsUK.format(testFormat1)).toEqual(momentUK.format(testFormat1))
    expect(dayjsUK.format(testFormat2)).toEqual(momentUK.format(testFormat2))
    expect(dayjsUK.format(testFormat3)).toEqual(momentUK.format(testFormat3))
  }
})

it('RelativeTime: Time from X', () => {
  const T = [
    [44.4, 'second'], // a few seconds
    [89.5, 'second'], // a minute
    [43, 'minute'], // 44 minutes
    [21, 'hour'], // 21 hours
    [25, 'day'], // 25 days
    [10, 'month'], // 2 month
    [18, 'month'] // 2 years
  ]

  T.forEach((t) => {
    dayjs.locale('uk')
    moment.locale('uk')
    expect(dayjs().from(dayjs().add(t[0], t[1])))
      .toBe(moment().from(moment().add(t[0], t[1])))
    expect(dayjs().from(dayjs().add(t[0], t[1]), true))
      .toBe(moment().from(moment().add(t[0], t[1]), true))
  })
})

it('hour', () => {
  const str0 = '2020-03-18 19:15:00'
  const str = '2020-03-18 20:15:00'
  const result = dayjs(str0).locale('uk').to(str)

  expect(result).toEqual(moment(str0).locale('uk').to(str))
  const result2 = dayjs(str).locale('uk').to(str0, true)
  expect(result2).toEqual('година') // different from moment.js
})

it('Week of year (ISO-8601: weekStart 1, yearStart 4)', () => {
  // Ukrainian locale follows ISO-8601 week numbering: the first week of the
  // year is the one containing 4 January (yearStart: 4).
  const cases = [
    ['2011-12-26 09:00:00', 52], // Dec 26 2011 should be week 52 of 2011
    ['2012-01-01 09:00:00', 52], // Jan  1 2012 should be week 52 of 2011
    ['2012-01-02 09:00:00', 1], // Jan  2 2012 should be week 1
    ['2012-01-08 09:00:00', 1], // Jan  8 2012 should be week 1
    ['2012-01-09 09:00:00', 2] // Jan  9 2012 should be week 2
  ]

  cases.forEach(([date, expected]) => {
    const d = dayjs(date).locale('uk')
    expect(d.week()).toBe(expected)
  })
})
