// App.jsx (приклад)
import AnecdoteList from './components/AnecdoteList'
import AnegdoteForm from './components/AnecdoteForm'
import AnecdoteFilter from './components/AnecdoteFilter'
const App = () => {
 

  return (
    <div>
      <h2>Anecdotes</h2>
      <AnecdoteList/>
      <AnegdoteForm/>
      <AnecdoteFilter/>
    </div>
  )
}

export default App
