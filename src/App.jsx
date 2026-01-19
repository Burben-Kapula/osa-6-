import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getAnecdotes } from './requests'

import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteFilter from './components/AnecdoteFilter'
import NotificationMessage from './components/NotificationMessage'

const App = () => {
  const [filter, setFilter] = useState('ALL')

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false,
  })

  if (result.isLoading) return <div>loading data...</div>
  if (result.isError) return <div>anecdote service not available due to problems in server</div>

  return (
    <div>
      <h2>Anecdotes</h2>
      <NotificationMessage />
      <AnecdoteForm />
      <AnecdoteFilter filter={filter} setFilter={setFilter} />
      <AnecdoteList anecdotes={result.data} filter={filter} />
    </div>
  )
}

export default App
