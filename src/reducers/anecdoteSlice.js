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
    voteAnecdote(state, action) {
      const id = action.payload
      const anecdoteToVote = state.find(a => a.id === id)
      if (anecdoteToVote) anecdoteToVote.votes += 1
    },
  },
})

export const { setAnecdotes, appendAnecdote, voteAnecdote } = anecdoteSlice.actions

// 6.14: GET /anecdotes
export const initializeAnecdotes = () => {
  return async (dispatch) => {
    const anecdotes = await anecdoteService.getAll()
    dispatch(setAnecdotes(anecdotes))
  }
}

// 6.15: POST /anecdotes
export const createAnecdote = (content) => {
  return async (dispatch) => {
    const created = await anecdoteService.createNew(content)
    dispatch(appendAnecdote(created))
  }
}

export default anecdoteSlice.reducer
