import { useDispatch } from 'react-redux'
import { createAnecdote } from '../reducers/anecdoteSlice'

const AnecdoteForm = () => {
  const dispatch = useDispatch()

  const onCreate = async (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value
    event.target.anecdote.value = ''
    dispatch(createAnecdote(content))
  }

  return (
    <form onSubmit={onCreate}>
      <input name="anecdote" />
      <button type="submit">create</button>
    </form>
  )
}

export default AnecdoteForm
