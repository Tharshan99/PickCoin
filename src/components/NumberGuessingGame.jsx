import React, { useState } from 'react';

const NumberGuessingGame = () => {
  const [wallet, setWallet] = useState(100);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [userGuess, setUserGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [message, setMessage] = useState('');
  const [randomNumber, setRandomNumber] = useState(null);
  const [gameHistory, setGameHistory] = useState([]);

  // Inline styles
  const styles = {
    gameContainer: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    },
    gameWrapper: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    headerCard: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      padding: '30px',
      marginBottom: '24px'
    },
    gameTitle: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      textAlign: 'center',
      color: '#333',
      marginBottom: '24px',
      margin: '0 0 24px 0'
    },
    headerContent: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '16px'
    },
    walletDisplay: {
      fontSize: '1.5rem',
      fontWeight: '600',
      color: '#10b981'
    },
    resetBtn: {
      background: '#6b7280',
      color: 'white',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    categoriesCard: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      padding: '30px',
      marginBottom: '24px'
    },
    sectionTitle: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '24px',
      margin: '0 0 24px 0'
    },
    categoriesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '24px'
    },
    categoryCard: {
      border: '2px solid #e5e7eb',
      borderRadius: '12px',
      padding: '24px',
      transition: 'all 0.3s ease',
      background: '#fafafa'
    },
    categoryTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '12px',
      margin: '0 0 12px 0'
    },
    categoryRange: {
      color: '#6b7280',
      marginBottom: '8px',
      fontSize: '1.1rem',
      margin: '0 0 8px 0'
    },
    categoryCost: {
      color: '#dc2626',
      fontWeight: '600',
      marginBottom: '16px',
      fontSize: '1.1rem',
      margin: '0 0 16px 0'
    },
    rewardsSection: {
      marginBottom: '20px'
    },
    rewardsTitle: {
      color: '#059669',
      fontWeight: '600',
      marginBottom: '8px',
      margin: '0 0 8px 0'
    },
    rewardItem: {
      color: '#059669',
      fontSize: '0.9rem',
      marginBottom: '4px',
      margin: '0 0 4px 0'
    },
    playBtn: {
      width: '100%',
      padding: '12px 16px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      background: '#3b82f6',
      color: 'white'
    },
    playBtnDisabled: {
      width: '100%',
      padding: '12px 16px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      fontSize: '1rem',
      background: '#d1d5db',
      color: '#6b7280',
      cursor: 'not-allowed'
    },
    gameCard: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      padding: '30px',
      marginBottom: '24px'
    },
    gameHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      flexWrap: 'wrap',
      gap: '16px'
    },
    gameCategoryTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#333',
      margin: '0'
    },
    newGameBtn: {
      background: '#8b5cf6',
      color: 'white',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    gameContent: {
      textAlign: 'center',
      marginBottom: '24px'
    },
    attemptsDisplay: {
      fontSize: '1.25rem',
      marginBottom: '16px',
      color: '#333',
      margin: '0 0 16px 0'
    },
    inputSection: {
      display: 'flex',
      justifyContent: 'center',
      gap: '16px',
      alignItems: 'center',
      flexWrap: 'wrap'
    },
    guessInput: {
      padding: '12px 16px',
      border: '2px solid #d1d5db',
      borderRadius: '8px',
      fontSize: '1.125rem',
      textAlign: 'center',
      width: '200px',
      transition: 'border-color 0.3s ease'
    },
    checkBtn: {
      background: '#10b981',
      color: 'white',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    checkBtnDisabled: {
      background: '#d1d5db',
      color: '#6b7280',
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      fontSize: '1rem',
      cursor: 'not-allowed'
    },
    message: {
      padding: '16px',
      borderRadius: '8px',
      textAlign: 'center',
      fontSize: '1.125rem',
      fontWeight: '600',
      marginTop: '16px'
    },
    messageSuccess: {
      background: '#d1fae5',
      color: '#065f46',
      border: '1px solid #10b981'
    },
    messageError: {
      background: '#fee2e2',
      color: '#991b1b',
      border: '1px solid #dc2626'
    },
    messageInfo: {
      background: '#dbeafe',
      color: '#1e40af',
      border: '1px solid #3b82f6'
    },
    historyCard: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      padding: '30px'
    },
    historyTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '24px',
      margin: '0 0 24px 0'
    },
    tableWrapper: {
      overflowX: 'auto'
    },
    historyTable: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '0.9rem'
    },
    tableHeader: {
      background: '#f9fafb',
      padding: '12px 8px',
      textAlign: 'left',
      fontWeight: '600',
      color: '#374151',
      borderBottom: '1px solid #e5e7eb'
    },
    tableCell: {
      padding: '12px 8px',
      borderBottom: '1px solid #000000ff',
      color: '#000000'
    },
    resultBadgeWon: {
      background: '#d1fae5',
      color: '#065f46',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '0.75rem',
      fontWeight: '600'
    },
    resultBadgeLost: {
      background: '#fee2e2',
      color: '#991b1b',
      padding: '4px 8px',
      borderRadius: '4px',
      fontSize: '0.75rem',
      fontWeight: '600'
    },
    coinsEarned: {
      color: '#059669',
      fontWeight: '600'
    }
  };

  const categories = {
    1: {
      name: 'Beginner',
      range: { min: 1, max: 9 },
      investment: 3,
      rewards: { 1: 6, 2: 5, 3: 3 },
      maxAttempts: 3
    },
    2: {
      name: 'Intermediate',
      range: { min: 10, max: 99 },
      investment: 30,
      rewards: { 1: 100, 2: 80, 3: 60, 4: 50, 5: 40 },
      maxAttempts: 5
    },
    3: {
      name: 'Advanced',
      range: { min: 100, max: 999 },
      investment: 300,
      rewards: { 1: 1500, 2: 1200, 3: 1000, 4: 800, 5: 700, 6: 600 },
      maxAttempts: 6
    }
  };

  const selectCategory = (categoryId) => {
    const category = categories[categoryId];
    
    if (wallet < category.investment) {
      setMessage(`Insufficient coins! You need ${category.investment} coins to play this category.`);
      return;
    }

    setSelectedCategory(categoryId);
    setWallet(wallet - category.investment);
    setAttempts(0);
    setGameActive(true);
    setUserGuess('');
    setMessage(`Category ${category.name} selected! Range: ${category.range.min}-${category.range.max}. You have ${category.maxAttempts} chances.`);
    
    // Generate random number for this game
    const min = category.range.min;
    const max = category.range.max;
    const random = Math.floor(Math.random() * (max - min + 1)) + min;
    setRandomNumber(random);
  };

  const makeGuess = () => {
    if (!gameActive || attempts >= categories[selectedCategory].maxAttempts) return;

    const guess = parseInt(userGuess);
    const category = categories[selectedCategory];
    
    if (isNaN(guess) || guess < category.range.min || guess > category.range.max) {
      setMessage(`Please enter a valid number between ${category.range.min} and ${category.range.max}`);
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guess === randomNumber) {
      // Win!
      const reward = category.rewards[newAttempts];
      setWallet(wallet + reward);
      setMessage(`🎉 Congratulations! You guessed ${randomNumber} correctly on attempt ${newAttempts}! You won ${reward} coins!`);
      setGameActive(false);
      
      // Add to game history
      setGameHistory([...gameHistory, {
        category: category.name,
        attempts: newAttempts,
        won: true,
        coinsEarned: reward,
        number: randomNumber
      }]);
    } else {
      if (newAttempts >= category.maxAttempts) {
        // Game over
        setMessage(`😞 Sorry! You've used all ${category.maxAttempts} chances. The correct number was ${randomNumber}. Try again!`);
        setGameActive(false);
        
        // Add to game history
        setGameHistory([...gameHistory, {
          category: category.name,
          attempts: newAttempts,
          won: false,
          coinsEarned: 0,
          number: randomNumber
        }]);
      } else {
        setMessage(`❌ Wrong! You have ${category.maxAttempts - newAttempts} chances left. Try again!`);
      }
    }

    setUserGuess('');
  };

  const startNewGame = () => {
    setSelectedCategory(null);
    setGameActive(false);
    setAttempts(0);
    setUserGuess('');
    setMessage('Select a category to start a new game!');
    setRandomNumber(null);
  };

  const resetWallet = () => {
    setWallet(100);
    setGameHistory([]);
    setMessage('Wallet reset to 100 coins!');
  };

  return (
    <div style={styles.gameContainer}>
      <div style={styles.gameWrapper}>
        {/* Header */}
        <div style={styles.headerCard}>
          <h1 style={styles.gameTitle}>🎯 Number Guessing Game</h1>
          <div style={styles.headerContent}>
            <div style={styles.walletDisplay}>💰 Wallet: {wallet} coins</div>
            <button onClick={resetWallet} style={styles.resetBtn}>
              Reset Wallet
            </button>
          </div>
        </div>

        {/* Categories */}
        {!selectedCategory && (
          <div style={styles.categoriesCard}>
            <h2 style={styles.sectionTitle}>Choose Your Category</h2>
            <div style={styles.categoriesGrid}>
              {Object.entries(categories).map(([id, category]) => (
                <div key={id} style={styles.categoryCard}>
                  <h3 style={styles.categoryTitle}>
                    Category {id}: {category.name}
                  </h3>
                  <p style={styles.categoryRange}>Range: {category.range.min}-{category.range.max}</p>
                  <p style={styles.categoryCost}>Cost: {category.investment} coins</p>
                  <div style={styles.rewardsSection}>
                    <p style={styles.rewardsTitle}>Rewards:</p>
                    {Object.entries(category.rewards).map(([attempt, reward]) => (
                      <p key={attempt} style={styles.rewardItem}>
                        {attempt === '1' ? '1st' : attempt === '2' ? '2nd' : attempt === '3' ? '3rd' : `${attempt}th`} chance: +{reward} coins
                      </p>
                    ))}
                  </div>
                  <button
                    onClick={() => selectCategory(parseInt(id))}
                    disabled={wallet < category.investment}
                    style={wallet < category.investment ? styles.playBtnDisabled : styles.playBtn}
                  >
                    {wallet < category.investment ? 'Insufficient Coins' : 'Play Now'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Game Area */}
        {selectedCategory && (
          <div style={styles.gameCard}>
            <div style={styles.gameHeader}>
              <h2 style={styles.gameCategoryTitle}>
                {categories[selectedCategory].name} - Range: {categories[selectedCategory].range.min}-{categories[selectedCategory].range.max}
              </h2>
              <button onClick={startNewGame} style={styles.newGameBtn}>
                New Game
              </button>
            </div>

            <div style={styles.gameContent}>
              <p style={styles.attemptsDisplay}>Attempts: {attempts}/{categories[selectedCategory].maxAttempts}</p>
              {gameActive && (
                <div style={styles.inputSection}>
                  <input
                    type="number"
                    value={userGuess}
                    onChange={(e) => setUserGuess(e.target.value)}
                    placeholder={`Enter ${categories[selectedCategory].range.min}-${categories[selectedCategory].range.max}`}
                    style={styles.guessInput}
                    min={categories[selectedCategory].range.min}
                    max={categories[selectedCategory].range.max}
                  />
                  <button
                    onClick={makeGuess}
                    disabled={!userGuess || attempts >= categories[selectedCategory].maxAttempts}
                    style={!userGuess || attempts >= categories[selectedCategory].maxAttempts ? styles.checkBtnDisabled : styles.checkBtn}
                  >
                    Check
                  </button>
                </div>
              )}
            </div>

            {message && (
              <div style={{
                ...styles.message,
                ...(message.includes('Congratulations') || message.includes('won')
                  ? styles.messageSuccess
                  : message.includes('Sorry') || message.includes('Wrong')
                  ? styles.messageError
                  : styles.messageInfo)
              }}>
                {message}
              </div>
            )}
          </div>
        )}

        {/* Game History */}
        {gameHistory.length > 0 && (
          <div style={styles.historyCard}>
            <h3 style={styles.historyTitle}>Game History</h3>
            <div style={styles.tableWrapper}>
              <table style={styles.historyTable}>
                <thead>
                  <tr>
                    <th style={styles.tableHeader}>Category</th>
                    <th style={styles.tableHeader}>Result</th>
                    <th style={styles.tableHeader}>Attempts</th>
                    <th style={styles.tableHeader}>Number</th>
                    <th style={styles.tableHeader}>Coins</th>
                  </tr>
                </thead>
                <tbody>
                  {gameHistory.slice(-10).reverse().map((game, index) => (
                    <tr key={index}>
                      <td style={styles.tableCell}>{game.category}</td>
                      <td style={styles.tableCell}>
                        <span style={game.won ? styles.resultBadgeWon : styles.resultBadgeLost}>
                          {game.won ? 'Won' : 'Lost'}
                        </span>
                      </td>
                      <td style={styles.tableCell}>{game.attempts}</td>
                      <td style={styles.tableCell}>{game.number}</td>
                      <td style={{...styles.tableCell, ...styles.coinsEarned}}>
                        {game.won ? `+${game.coinsEarned}` : '0'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NumberGuessingGame;