// The sample data's own day.
export const today = (t) => `2026-11-22T${t}:00`
export const yesterday = (t) => `2026-11-21T${t}:00`
export const ago = (sec) => new Date(Date.parse(`${today('08:46')}Z`) - sec * 1000).toISOString().slice(0, 19)
