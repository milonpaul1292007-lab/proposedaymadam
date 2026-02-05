import React, { useState } from 'react';
import './App.css';

function App() {
  const [isAccepted, setIsAccepted] = useState(false);

  const handleYesClick = () => {
    setIsAccepted(true);
    createHearts();
  };

  const createHearts = () => {
    const colors = ['#ff4d6d', '#d63384', '#ff8fa3', '#fff0f5'];
    
    // Create 50 hearts
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤';
        heart.classList.add('floating-heart');
        
        // Random styles
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        document.body.appendChild(heart);

        // Cleanup
        setTimeout(() => {
          heart.remove();
        }, 5000);
      }, i * 100);
    }
  };

  return (
    <div className="app-container">
      
      {!isAccepted ? (
        // --- SCREEN 1: PROPOSAL ---
        <div className="proposal-screen">
          <div className="heart-icon">❤</div>
          <h1 className="question">Will you be mine?</h1>
          
          <div className="btn-group">
            <button className="yes-btn" onClick={handleYesClick}>Yes</button>
            
            <div className="no-wrapper">
              <button className="no-btn">No</button>
              <div className="popup-message">
                You are already mine so choose the yes option!
              </div>
            </div>
          </div>
        </div>
      ) : (
        // --- SCREEN 2: TIMELINE ---
        <div className="timeline-screen">
          <div className="top-header">
            <h1>Our Journey</h1>
          </div>

          <div className="timeline-line"></div>

          {/* Wrapper for flex layout (helper for mobile alignment) */}
          <div className="timeline-line-content" style={{width: '100%', height: '100%', position: 'relative'}}>
            
            {/* PICTURE 1 (LEFT) */}
            <div className="t-point p1">
              <div className="polaroid">
                {/* REPLACE THIS IMAGE SRC */}
                <img 
                  src="propose.jpeg" 
                  alt="Start" 
                />
              </div>
              <div className="date-badge">10 Aug 2023</div>
            </div>

            {/* CENTER MESSAGE */}
            <div className="center-msg-container">
              <h3>Our Story...</h3>
              <p>
                our story started with a random expression of
               feeling with 100 of thoughts of rejection on 10 aug 2023
                but the expression of feeling went good and now we are here 
                and more to goo and wanna take the worth of 7 fere for 7 janam <br/><br/>
                Love you forever Madam! ❤️👰🤵‍♂️💫"
              </p>
            </div>

            {/* PICTURE 2 (RIGHT) */}
            <div className="t-point p2">
              <div className="polaroid">
                 {/* REPLACE THIS IMAGE SRC */}
                <img 
                  src="infinity.jpeg" 
                  alt="Madam" 
                />
              </div>
              <div className="date-badge">Forever & Always</div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default App;