import { useContext } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateAnecdote } from '../requests'
import NotificationContext from './NotificationContext' // <- швидше за все так правильно

const AnecdoteList = ({ anecdotes, filter }) => {
  const queryClient = useQueryClient()
  const { setNotification } = useContext(NotificationContext)

  const voteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
      setNotification(`you voted '${updated.content}'`, 5)
    },
  })

  const handleVote = (anecdote) => {
    voteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 })
  }

  // 1) фільтр як у твоєму старому варіанті (через avgVotes)
  let filtered = anecdotes
  if (filter === 'IMPORTANT' || filter === 'NONIMPORTANT') {
    const avgVotes = anecdotes.reduce((sum, a) => sum + a.votes, 0) / (anecdotes.length || 1)
    filtered =
      filter === 'IMPORTANT'
        ? anecdotes.filter(a => a.votes >= avgVotes)
        : anecdotes.filter(a => a.votes < avgVotes)
  }

  // 2) завжди сортуємо за votes desc
  const anecdotesToShow = [...filtered].sort((a, b) => b.votes - a.votes)

  return (
    <div>
      {anecdotesToShow.map(a => (
        <div key={a.id}>
          <div>{a.content}</div>
          <div>
            has {a.votes}{' '}
            <button onClick={() => handleVote(a)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
