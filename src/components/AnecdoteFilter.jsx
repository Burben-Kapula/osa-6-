const AnecdoteFilter = ({ filter, setFilter }) => {
  return (
    <div>
      all <input
        type="radio"
        name="filter"
        checked={filter === 'ALL'}
        onChange={() => setFilter('ALL')}
      />
      important <input
        type="radio"
        name="filter"
        checked={filter === 'IMPORTANT'}
        onChange={() => setFilter('IMPORTANT')}
      />
      nonimportant <input
        type="radio"
        name="filter"
        checked={filter === 'NONIMPORTANT'}
        onChange={() => setFilter('NONIMPORTANT')}
      />
    </div>
  )
}

export default AnecdoteFilter
