function SuccessModal({ onClose }) {
  return (
    <div className="success-modal">
      <div className="success-content">
        <h2 className="success-title">Успешно!</h2>
        <button className="back-button" onClick={onClose}>
          ← 
        </button>
      </div>
    </div>
  )
}

export default SuccessModal
