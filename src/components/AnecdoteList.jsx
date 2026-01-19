import { useSelector, useDispatch } from 'react-redux'
import { voteAnecdote } from '../reducers/anecdoteSlice'
import { setNotification, clearNotification } from '../reducers/notificationSlice'  // 👈 додано clearNotification!

const AnecdoteList = () => {
  const dispatch = useDispatch()  // на початок

  // Один селектор з фільтром/sort
  const anecdotesToShow = useSelector(({ anecdotes, filter }) => {
    let filtered = anecdotes  // state.anecdotes!
    if (filter === 'IMPORTANT' || filter === 'NONIMPORTANT') {
      const avgVotes = anecdotes.reduce((sum, a) => sum + a.votes, 0) / anecdotes.length || 0
      if (filter === 'IMPORTANT') {
        filtered = anecdotes.filter(a => a.votes >= avgVotes)
      } else {
        filtered = anecdotes.filter(a => a.votes < avgVotes)
      }
    }
    return [...filtered].sort((a, b) => b.votes - a.votes)
  })

  const handleVote = (anecdote) => {
    dispatch(voteAnecdote(anecdote.id))
    dispatch(setNotification(`you voted '${anecdote.content}'`))
    setTimeout(() => dispatch(clearNotification()), 5000)
  }

  return (
    <div>
      <h2>Anecdotes</h2>
      {anecdotesToShow.map(anecdote => (  // anecdotesToShow!
        <div key={anecdote.id}>
          <div>
            {anecdote.content}
          </div>
          <div>
            has {anecdote.votes}
              <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
