// One record per changeable item. Course and learner boundaries also apply offline.
export function createStore(storage, course, learner = 'guest', onFailure = () => {}) {
  const prefix = ['study', 'v1', course, learner, ''].map(encodeURIComponent).join(':')
  const cache = new Map()
  let failed = false
  function get(key, fallback = null) {
    if (failed && cache.has(key)) return cache.get(key)
    try {
      const raw = storage.getItem(prefix + key)
      if (raw === null) return fallback
      const value = JSON.parse(raw)
      cache.set(key, value)
      return value
    } catch {
      onFailure()
      return cache.has(key) ? cache.get(key) : fallback
    }
  }
  function set(key, value) {
    cache.set(key, value)
    try {
      storage.setItem(prefix + key, JSON.stringify(value))
      return true
    } catch {
      failed = true
      onFailure()
      return false
    }
  }
  return { get, set }
}
export const intervals = [1, 3, 7, 14]
export function reviewAfter(previous, correct, now = new Date(), review = false) {
  if (correct && (!previous || !review || previous.due > now.getTime())) return previous
  const stage = correct ? previous.stage + 1 : 0
  if (stage === intervals.length) return null
  const date = new Date(now)
  date.setDate(date.getDate() + intervals[stage])
  return { stage, due: date.getTime() }
}
export function dailyKey(date = new Date()) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].join('-')
}
export const remaining = (quiz, now = Date.now()) =>
  quiz.end ? Math.max(0, Math.ceil((quiz.end - now) / 1000)) : null
export function grade(quiz, lookup) {
  const ids = quiz.ids.filter((id) => !quiz.unscored?.includes(id))
  const right = ids.filter((id) => lookup(id).correct === quiz.answers[id]).length
  return { right, total: ids.length, percent: Math.round((right * 100) / ids.length) }
}
