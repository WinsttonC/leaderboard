function Leaderboard({ participants, onNavigateToAdd }) {
  return (
    <div className="leaderboard-page">
      <h1 className="title">ALGO RACE</h1>
      
      <div className="participants-container">
        {participants.map((participant, index) => (
          <div key={index} className="participant-card">
            <div className="participant-name">{participant.name}</div>
            <div className="participant-points">{participant.points}</div>
          </div>
        ))}
      </div>
      
      <button className="add-button" onClick={onNavigateToAdd}>
        ADD
      </button>
    </div>
  )
}

export default Leaderboard
