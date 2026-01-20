import { useState } from 'react'
import SuccessModal from './SuccessModal'

function AddPoints({ participants, onSuccess, onBack }) {
  const [selectedParticipant, setSelectedParticipant] = useState(0)
  const [points, setPoints] = useState('')
  const [file, setFile] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!points || !file) {
      alert('Заполните все поля')
      return
    }

    const pointsNum = parseInt(points)
    if (isNaN(pointsNum) || pointsNum <= 0) {
      alert('Введите корректное количество очков')
      return
    }

    setIsSubmitting(true)

    const formData = new FormData()
    formData.append('participant_name', participants[selectedParticipant].name)
    formData.append('points', pointsNum)
    formData.append('file', file)

    try {
      const response = await fetch('http://localhost:8000/api/add-points', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        setShowSuccess(true)
      } else {
        const error = await response.json()
        alert(error.detail || 'Ошибка при добавлении очков')
      }
    } catch (error) {
      alert('Ошибка соединения с сервером')
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleParticipant = () => {
    setSelectedParticipant((prev) => (prev + 1) % participants.length)
  }

  const handleSuccessClose = () => {
    setShowSuccess(false)
    onSuccess()
  }

  if (showSuccess) {
    return <SuccessModal onClose={handleSuccessClose} />
  }

  return (
    <div className="add-points-page">
      <div className="participant-selector" onClick={toggleParticipant}>
        <div className="selector-icon">👤</div>
        <div className="selector-name">{participants[selectedParticipant]?.name}</div>
      </div>

      <form onSubmit={handleSubmit} className="add-form">
        <div className="form-group">
          <label>Количество</label>
          <input
            type="number"
            value={points}
            onChange={(e) => setPoints(e.target.value)}
            className="points-input"
            min="1"
          />
        </div>

        <div className="form-group">
          <label className="file-label">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              accept="image/jpeg,image/png,image/webp"
              className="file-input"
            />
            <span className="file-button">
              {file ? file.name : 'Выбрать файл'}
            </span>
          </label>
        </div>

        <button 
          type="submit" 
          className="send-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'ОТПРАВКА...' : 'SEND'}
        </button>
      </form>
    </div>
  )
}

export default AddPoints
