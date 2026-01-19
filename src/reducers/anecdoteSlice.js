import { createSlice } from '@reduxjs/toolkit'
import * as anecdoteService from '../services/anecdotes'

const anecdoteSlice = createSlice({
  name: 'anecdotes',
  initialState: [],
  reducers: {
    setAnecdotes(state, action) {
      return action.payload
    },
    appendAnecdote(state, action) {
      state.push(action.payload)
    },
    replaceAnecdote(state, action) {
      const updated = action.payload
      return state.map(a => (a.id !== updated.id ? a : updated))
    },
  },
})

export const { setAnecdotes, appendAnecdote, replaceAnecdote } =
  anecdoteSlice.actions

export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

export const createAnecdote = (content) => {
  return async (dispatch) => {
    const created = await anecdoteService.createNew(content)
    dispatch(appendAnecdote(created))
  }
}

// 6.18: ОЦЕ ТЕ, ЩО ІМПОРТУЄ UI
export const voteAnecdote = (id) => {
  return async (dispatch, getState) => {
    const anecdote = getState().anecdotes.find(a => a.id === id)
    const updated = { ...anecdote, votes: anecdote.votes + 1 }
    const saved = await anecdoteService.update(updated)
    dispatch(replaceAnecdote(saved))
  }
}

export default anecdoteSlice.reducer
