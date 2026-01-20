import { useState, useEffect } from 'react'
import './App.css'
import Leaderboard from './components/Leaderboard'
import AddPoints from './components/AddPoints'

function App() {
  const [currentPage, setCurrentPage] = useState('leaderboard')
  const [participants, setParticipants] = useState([])

  const fetchParticipants = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/participants')
      const data = await response.json()
      setParticipants(data.participants)
    } catch (error) {
      console.error('Error fetching participants:', error)
    }
  }

  useEffect(() => {
    fetchParticipants()
  }, [])

  return (
    <div className="app">
      {currentPage === 'leaderboard' ? (
        <Leaderboard 
          participants={participants}
          onNavigateToAdd={() => setCurrentPage('add')}
        />
      ) : (
        <AddPoints 
          participants={participants}
          onSuccess={() => {
            fetchParticipants()
            setCurrentPage('leaderboard')
          }}
          onBack={() => setCurrentPage('leaderboard')}
        />
      )}
    </div>
  )
}

export default App
