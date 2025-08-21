import { useState } from 'react'
import { FaStar, FaRegStar } from "react-icons/fa";
import './App.css'

function App() {
  const [rating, setRating] = useState(0)


  return (
    <div className="center-container">
      <div className='card'>
        <h2>
          How many stars would you give to our <span className='text-center'>Online Code Editor?</span>
        </h2>
      
      <div className="stars">
        {[...Array(5)].map((_, index) => {
          const starValue = index + 1;
          return (
            <span
              className="star"
              key={index}
              onClick={() => setRating(starValue)}
              style={{ cursor: 'pointer' }}
            >
              {starValue <= rating ? (
                <FaStar color="#ffc107" size={60} />
              ) : (
                <FaRegStar color="#e4e5e9" size={60} />
              )}
            </span>
          );
        })}
      </div>
      <div className="text">
        <p>Excellent! We're thrilled to hear you had such a positive experience. <span className='text-center'>Thank you for choosing our platform</span></p>
      </div>
      </div>
    </div>
  )
}

export default App
