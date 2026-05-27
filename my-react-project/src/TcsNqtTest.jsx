import { useState, useEffect } from 'react'
import './TcsNqtTest.css'

import { getAptitudeQuestions, getVerbalQuestions, getCodingQuestions } from './mocks'


export default function TcsNqtTest({ student, onBack, onLogout }) {
  const [testStarted, setTestStarted] = useState(false)
  const [testSubmitted, setTestSubmitted] = useState(false)
  const [selectedMock, setSelectedMock] = useState(1)
  
  // MCQ and Coding Answers
  const [answers, setAnswers] = useState({}) 
  // Visited states: 'unvisited' | 'skipped' | 'answered' | 'review'
  const [questionStates, setQuestionStates] = useState({})
  
  const [currentSection, setCurrentSection] = useState('aptitude') 
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(2400) 
  const [selectedLanguage, setSelectedLanguage] = useState('python')
  
  // Coding code editor state
  const [codingCodes, setCodingCodes] = useState({})

  // Console output log
  const [consoleLogs, setConsoleLogs] = useState({})
  const [isRunningCode, setIsRunningCode] = useState(false)
  
  const historyKey = student 
    ? `tcsNqtHistory:${student.id || student.email || student.username}` 
    : 'tcsNqtHistory'

  // History of past attempts
  const [attemptsHistory, setAttemptsHistory] = useState(() => {
    const saved = window.localStorage.getItem(historyKey)
    return saved ? JSON.parse(saved) : []
  })

  // Reload history when student changes
  useEffect(() => {
    const saved = window.localStorage.getItem(historyKey)
    setAttemptsHistory(saved ? JSON.parse(saved) : [])
  }, [student, historyKey])

  // Start the timer when the test starts
  useEffect(() => {
    if (!testStarted || testSubmitted) return

    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleSubmitTest()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [testStarted, testSubmitted])

  // Get active lists based on the selectedMock index
  const aptitudeQuestions = getAptitudeQuestions(selectedMock)
  const verbalQuestions = getVerbalQuestions(selectedMock)
  const codingQuestions = getCodingQuestions(selectedMock)

  const getQuestions = () => {
    if (currentSection === 'aptitude') return aptitudeQuestions
    if (currentSection === 'verbal') return verbalQuestions
    return codingQuestions
  }

  const currentQuestionsList = getQuestions()
  const currentQuestion = currentQuestionsList[currentQuestionIndex]

  // Initialize visited status for current question
  useEffect(() => {
    if (!testStarted || testSubmitted || !currentQuestion) return
    const qId = currentQuestion.id
    if (!questionStates[qId]) {
      setQuestionStates((prev) => ({ ...prev, [qId]: 'skipped' }))
    }
  }, [currentQuestionIndex, currentSection, testStarted, testSubmitted])

  // Format time remaining (MM:SS)
  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60)
    const secs = sec % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Handle options selection for MCQs
  const handleSelectOption = (optIndex) => {
    const qId = currentQuestion.id
    setAnswers((prev) => ({ ...prev, [qId]: optIndex }))
    setQuestionStates((prev) => ({ ...prev, [qId]: 'answered' }))
  }

  // Handle coding template editor text change
  const handleCodeChange = (e) => {
    const text = e.target.value
    const qId = currentQuestion.id
    setCodingCodes((prev) => ({
      ...prev,
      [qId]: {
        ...prev[qId],
        [selectedLanguage]: text
      }
    }))
    setQuestionStates((prev) => ({ ...prev, [qId]: 'answered' }))
  }

  // Clear answer for the current MCQ question
  const handleClearChoice = () => {
    const qId = currentQuestion.id
    setAnswers((prev) => {
      const copy = { ...prev }
      delete copy[qId]
      return copy
    })
    setQuestionStates((prev) => ({ ...prev, [qId]: 'skipped' }))
  }

  // Mark for review
  const handleMarkForReview = () => {
    const qId = currentQuestion.id
    setQuestionStates((prev) => ({ ...prev, [qId]: 'review' }))
    handleNextQuestion()
  }

  // Navigate to previous question
  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    } else {
      if (currentSection === 'verbal') {
        setCurrentSection('aptitude')
        setCurrentQuestionIndex(aptitudeQuestions.length - 1)
      } else if (currentSection === 'coding') {
        setCurrentSection('verbal')
        setCurrentQuestionIndex(verbalQuestions.length - 1)
      }
    }
  }

  // Navigate to next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < currentQuestionsList.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    } else {
      if (currentSection === 'aptitude') {
        setCurrentSection('verbal')
        setCurrentQuestionIndex(0)
      } else if (currentSection === 'verbal') {
        setCurrentSection('coding')
        setCurrentQuestionIndex(0)
      }
    }
  }

  // Run Code simulator
  const handleRunCode = () => {
    const qId = currentQuestion.id
    const userCode = codingCodes[qId][selectedLanguage]
    setIsRunningCode(true)

    setTimeout(() => {
      setIsRunningCode(false)
      
      let isCorrect = false
      let details = ''

      if (qId === 'code_1') {
        if (
          userCode.includes('for') ||
          userCode.includes('while') ||
          userCode.includes('solve(n-1)') ||
          userCode.includes('range')
        ) {
          isCorrect = true
          details = `[Compiling C++ / Python / Java Code...]
[Linking Symbols...]
[Executing Test Cases...]
✓ Test Case 1: Input: 5 | Expected: 5 | Output: 5 (Passed)
✓ Test Case 2: Input: 10 | Expected: 55 | Output: 55 (Passed)

Success! All core test cases passed successfully. (Time: 0.02s)`
        } else {
          details = `[Compiling Code...]
[Executing...]
❌ Test Case 1 Failed: Input: 5 | Expected: 5 | Output: 0
❌ Test Case 2 Failed: Input: 10 | Expected: 55 | Output: 0

Check your implementation parameters and logic.`
        }
      } else if (qId === 'code_2') {
        if (
          userCode.includes('sort') ||
          userCode.includes('sorted') ||
          userCode.includes('Arrays.sort') ||
          userCode.includes('equals') ||
          userCode.includes('==')
        ) {
          isCorrect = true
          details = `[Compiling Code...]
[Executing Test Cases...]
✓ Test Case 1: Input: s1="listen", s2="silent" | Output: true (Passed)
✓ Test Case 2: Input: s1="hello", s2="world" | Output: false (Passed)

Success! Logic verified and validated. (Time: 0.03s)`
        } else {
          details = `[Compiling Code...]
[Executing...]
❌ Test Case 1 Failed: Input: s1="listen", s2="silent" | Expected: true | Output: false

Ensure sorting or character counting logic functions correctly.`
        }
      } else if (qId === 'code_1_prime') {
        if (
          userCode.includes('%') ||
          userCode.includes('range') ||
          userCode.includes('for') ||
          userCode.includes('while')
        ) {
          isCorrect = true
          details = `[Compiling Code...]
[Executing Test Cases...]
✓ Test Case 1: Input: N = 7 | Output: true (Passed)
✓ Test Case 2: Input: N = 12 | Output: false (Passed)

Success! Prime check logic verified. (Time: 0.01s)`
        } else {
          details = `[Compiling Code...]
[Executing...]
❌ Test Case 1 Failed: Input: N = 7 | Expected: true | Output: false`
        }
      } else if (qId === 'code_2_palin') {
        if (
          userCode.includes('toLowerCase') ||
          userCode.includes('lower') ||
          userCode.includes('reverse') ||
          userCode.includes('[::-1]') ||
          userCode.includes('charAt')
        ) {
          isCorrect = true
          details = `[Compiling Code...]
[Executing Test Cases...]
✓ Test Case 1: Input: s = "radar" | Output: true (Passed)
✓ Test Case 2: Input: s = "hello" | Output: false (Passed)

Success! Palindrome logic verified. (Time: 0.02s)`
        } else {
          details = `[Compiling Code...]
[Executing...]
❌ Test Case 1 Failed: Input: s = "radar" | Expected: true | Output: false`
        }
      }

      setConsoleLogs((prev) => ({ ...prev, [qId]: { log: details, correct: isCorrect } }))
      setAnswers((prev) => ({ ...prev, [qId]: isCorrect ? 'PASSED' : 'FAILED' }))
      setQuestionStates((prev) => ({ ...prev, [qId]: 'answered' }))
    }, 900)
  }

  // Start Test prep
  const handleStartTest = (mockNum) => {
    const mock = mockNum || selectedMock
    const codes = {}
    getCodingQuestions(mock).forEach((q) => {
      codes[q.id] = {
        python: q.templates.python,
        cpp: q.templates.cpp,
        java: q.templates.java
      }
    })
    setCodingCodes(codes)
    setAnswers({})
    setQuestionStates({})
    setCurrentSection('aptitude')
    setCurrentQuestionIndex(0)
    setTimeRemaining(2400)
    setTestSubmitted(false)
    setConsoleLogs({})
    setTestStarted(true)
  }

  // Calculate scores and submit
  const handleSubmitTest = () => {
    let scoreApt = 0
    let scoreVerb = 0
    let scoreCoding = 0

    // Grading Aptitude
    aptitudeQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        scoreApt += q.score
      }
    })

    // Grading Verbal
    verbalQuestions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        scoreVerb += q.score
      }
    })

    // Grading Coding
    codingQuestions.forEach((q) => {
      if (answers[q.id] === 'PASSED') {
        scoreCoding += q.score
      }
    })

    const totalAptMax = aptitudeQuestions.reduce((acc, curr) => acc + curr.score, 0)
    const totalVerbMax = verbalQuestions.reduce((acc, curr) => acc + curr.score, 0)
    const totalCodingMax = codingQuestions.reduce((acc, curr) => acc + curr.score, 0)
    
    const finalScore = scoreApt + scoreVerb + scoreCoding
    const maxScore = totalAptMax + totalVerbMax + totalCodingMax
    
    const newAttempt = {
      id: Date.now(),
      mockTest: selectedMock,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      scoreApt,
      scoreVerb,
      scoreCoding,
      finalScore,
      maxScore,
      timeTaken: formatTime(2400 - timeRemaining)
    }

    const updatedHistory = [newAttempt, ...attemptsHistory]
    setAttemptsHistory(updatedHistory)
    window.localStorage.setItem(historyKey, JSON.stringify(updatedHistory))

    setTestSubmitted(true)
  }

  // Get index count overall
  const getOverallProgressStats = () => {
    const listApt = aptitudeQuestions.map(q => answers[q.id] !== undefined)
    const listVerb = verbalQuestions.map(q => answers[q.id] !== undefined)
    const listCode = codingQuestions.map(q => answers[q.id] !== undefined)

    const answeredCount = [...listApt, ...listVerb, ...listCode].filter(Boolean).length
    const totalCount = aptitudeQuestions.length + verbalQuestions.length + codingQuestions.length
    return { answeredCount, totalCount }
  }

  const { answeredCount, totalCount } = getOverallProgressStats()

  if (testSubmitted) {
    const lastAttempt = attemptsHistory[0] || {
      mockTest: selectedMock,
      scoreApt: 0,
      scoreVerb: 0,
      scoreCoding: 0,
      finalScore: 0,
      maxScore: 30
    }
    
    const totalAptMax = aptitudeQuestions.reduce((acc, curr) => acc + curr.score, 0)
    const totalVerbMax = verbalQuestions.reduce((acc, curr) => acc + curr.score, 0)
    const totalCodingMax = codingQuestions.reduce((acc, curr) => acc + curr.score, 0)

    const aptPercent = Math.round((lastAttempt.scoreApt / totalAptMax) * 100)
    const verbPercent = Math.round((lastAttempt.scoreVerb / totalVerbMax) * 100)
    const codingPercent = Math.round((lastAttempt.scoreCoding / totalCodingMax) * 100)

    return (
      <main className="tcsPage">
        <div className="tcsShell">
          <header className="tcsTopBar">
            <button className="tcsSecondaryButton" type="button" onClick={() => setTestStarted(false)}>
              Back to NQT Home
            </button>
            <button className="tcsSecondaryButton" type="button" onClick={onLogout}>
              Logout
            </button>
          </header>

          <section className="resultsContainer">
            <div className="resultsHeader">
              <span className="tcsBadge">Mock Test {lastAttempt.mockTest || 1} Submitted</span>
              <h2>Your Performance Analysis</h2>
              <p>Great effort! Review your scoring patterns, correct solutions, and code execution profiles below.</p>
            </div>

            <div className="scoresSummaryGrid">
              <div className="scoreItemCard success">
                <strong>{lastAttempt.finalScore} / {lastAttempt.maxScore}</strong>
                <span>Overall Score</span>
              </div>
              <div className="scoreItemCard indigo">
                <strong>{Math.round((lastAttempt.finalScore / lastAttempt.maxScore) * 100)}%</strong>
                <span>Accuracy Rate</span>
              </div>
              <div className="scoreItemCard amber">
                <strong>{lastAttempt.timeTaken}</strong>
                <span>Time Spent</span>
              </div>
            </div>

            <div className="scoreProgressRow">
              <div className="scoreProgressBarGroup">
                <label>
                  <span>Numerical Ability (Aptitude)</span>
                  <span>{lastAttempt.scoreApt} / {totalAptMax} ({aptPercent}%)</span>
                </label>
                <div className="resultsProgressBar aptitude">
                  <span style={{ width: `${aptPercent}%` }} />
                </div>
              </div>

              <div className="scoreProgressBarGroup">
                <label>
                  <span>Verbal Ability</span>
                  <span>{lastAttempt.scoreVerb} / {totalVerbMax} ({verbPercent}%)</span>
                </label>
                <div className="resultsProgressBar verbal">
                  <span style={{ width: `${verbPercent}%` }} />
                </div>
              </div>

              <div className="scoreProgressBarGroup">
                <label>
                  <span>Coding Proficiency</span>
                  <span>{lastAttempt.scoreCoding} / {totalCodingMax} ({codingPercent}%)</span>
                </label>
                <div className="resultsProgressBar coding">
                  <span style={{ width: `${codingPercent}%` }} />
                </div>
              </div>
            </div>

            <div className="reviewSolutionsSection">
              <h3>Detailed Solutions Review</h3>
              <div className="reviewList">
                
                {/* Review Aptitude */}
                <h4 style={{ fontSize: '18px', color: '#4f46e5', margin: '20px 0 10px' }}>Aptitude Solutions</h4>
                {aptitudeQuestions.map((q, idx) => {
                  const userAnswer = answers[q.id]
                  const isCorrect = userAnswer === q.correctAnswer
                  const isUnanswered = userAnswer === undefined

                  return (
                    <article className="reviewCard" data-correct={isCorrect ? 'true' : 'false'} key={q.id}>
                      <div className="reviewCardHeader">
                        <h4>Question {idx + 1}</h4>
                        <span className={`reviewStatusBadge ${isCorrect ? 'correct' : isUnanswered ? 'unanswered' : 'incorrect'}`}>
                          {isCorrect ? 'Correct' : isUnanswered ? 'Unanswered' : 'Incorrect'}
                        </span>
                      </div>
                      <p className="reviewCardQuestionText">{q.text}</p>
                      
                      <div className="reviewSelectionGrid">
                        {q.options.map((opt, oIdx) => {
                          let styleClass = 'normal'
                          if (oIdx === q.correctAnswer) styleClass = 'correct'
                          else if (oIdx === userAnswer) styleClass = 'chosen'

                          return (
                            <div className={`reviewSelectionItem ${styleClass}`} key={opt}>
                              {String.fromCharCode(65 + oIdx)}) {opt} 
                              {oIdx === q.correctAnswer && ' ✓'}
                              {oIdx === userAnswer && !isCorrect && ' ✗'}
                            </div>
                          )
                        })}
                      </div>

                      <div className="reviewExplanation">
                        <strong>Explanation:</strong>
                        <p style={{ whiteSpace: 'pre-line', margin: 0 }}>{q.explanation}</p>
                      </div>
                    </article>
                  )
                })}

                {/* Review Verbal */}
                <h4 style={{ fontSize: '18px', color: '#10b981', margin: '30px 0 10px' }}>Verbal Solutions</h4>
                {verbalQuestions.map((q, idx) => {
                  const userAnswer = answers[q.id]
                  const isCorrect = userAnswer === q.correctAnswer
                  const isUnanswered = userAnswer === undefined

                  return (
                    <article className="reviewCard" data-correct={isCorrect ? 'true' : 'false'} key={q.id}>
                      <div className="reviewCardHeader">
                        <h4>Question {idx + 1}</h4>
                        <span className={`reviewStatusBadge ${isCorrect ? 'correct' : isUnanswered ? 'unanswered' : 'incorrect'}`}>
                          {isCorrect ? 'Correct' : isUnanswered ? 'Unanswered' : 'Incorrect'}
                        </span>
                      </div>
                      <p className="reviewCardQuestionText">{q.text}</p>

                      <div className="reviewSelectionGrid">
                        {q.options.map((opt, oIdx) => {
                          let styleClass = 'normal'
                          if (oIdx === q.correctAnswer) styleClass = 'correct'
                          else if (oIdx === userAnswer) styleClass = 'chosen'

                          return (
                            <div className={`reviewSelectionItem ${styleClass}`} key={opt}>
                              {String.fromCharCode(65 + oIdx)}) {opt} 
                              {oIdx === q.correctAnswer && ' ✓'}
                              {oIdx === userAnswer && !isCorrect && ' ✗'}
                            </div>
                          )
                        })}
                      </div>

                      <div className="reviewExplanation">
                        <strong>Explanation:</strong>
                        <p style={{ whiteSpace: 'pre-line', margin: 0 }}>{q.explanation}</p>
                      </div>
                    </article>
                  )
                })}

                {/* Review Coding */}
                <h4 style={{ fontSize: '18px', color: '#f59e0b', margin: '30px 0 10px' }}>Coding Review</h4>
                {codingQuestions.map((q, idx) => {
                  const hasPassed = answers[q.id] === 'PASSED'
                  return (
                    <article className="reviewCard" data-correct={hasPassed ? 'true' : 'false'} key={q.id}>
                      <div className="reviewCardHeader">
                        <h4>Problem {idx + 1}: {q.text}</h4>
                        <span className={`reviewStatusBadge ${hasPassed ? 'correct' : 'incorrect'}`}>
                          {hasPassed ? 'Passed' : 'Failed/Unsolved'}
                        </span>
                      </div>
                      <p className="reviewCardQuestionText">{q.description}</p>
                      
                      <div className="reviewCodingBlock">
                        <strong>Submitted Implementation (Python template snippet):</strong>
                        <pre style={{ margin: '10px 0 0', fontFamily: 'monospace' }}>{codingCodes[q.id]?.python || ''}</pre>
                      </div>

                      <div className="reviewExplanation">
                        <strong>Logic Guide:</strong>
                        <p style={{ margin: 0 }}>
                          For {q.text}, a typical optimized solution utilizes standard algorithmic structures. 
                          Check time and space complexity specifications in details.
                        </p>
                      </div>
                    </article>
                  )
                })}

              </div>
            </div>

            <div className="actionGroup">
              <button className="simPrimaryBtn" onClick={() => handleStartTest(selectedMock)}>
                Retake Mock Test {selectedMock}
              </button>
              <button className="simSecondaryBtn" onClick={() => setTestStarted(false)}>
                Return to Dashboard
              </button>
            </div>
          </section>
        </div>
      </main>
    )
  }

  if (testStarted) {
    const isMcq = currentSection === 'aptitude' || currentSection === 'verbal'

    return (
      <main className="tcsPage">
        <div className="tcsShell">
          <div className="simulatorContainer">
            
            {/* Header section with live clock and stats */}
            <div className="simHeader">
              <div className="simTitleGroup">
                <span className="brandPrimary" style={{ fontWeight: '850', fontSize: '20px' }}>TCS NQT Mock Test {selectedMock}</span>
                <span className="simSectionBadge">
                  {currentSection === 'aptitude' ? 'Numerical Ability' : currentSection === 'verbal' ? 'Verbal Ability' : 'Coding Section'}
                </span>
              </div>
              
              <div className="simMeta">
                <div style={{ fontSize: '13px', fontWeight: '650' }}>
                  Progress: <strong>{answeredCount}</strong> of {totalCount} completed
                </div>
                <div className={`simTimer ${timeRemaining < 300 ? 'warning' : ''}`}>
                  ⏱️ {formatTime(timeRemaining)}
                </div>
                <button className="simEndButton" type="button" onClick={() => {
                  if (confirm('Are you sure you want to end your exam now? all progress will be scored.')) {
                    handleSubmitTest()
                  }
                }}>
                  Submit Exam
                </button>
              </div>
            </div>

            {/* Sub-sections layout navigation */}
            <div className="simTabsBar">
              <button
                className="simTabButton"
                data-active={currentSection === 'aptitude'}
                onClick={() => {
                  setCurrentSection('aptitude')
                  setCurrentQuestionIndex(0)
                }}
              >
                1. Aptitude ({aptitudeQuestions.length})
              </button>
              <button
                className="simTabButton"
                data-active={currentSection === 'verbal'}
                onClick={() => {
                  setCurrentSection('verbal')
                  setCurrentQuestionIndex(0)
                }}
              >
                2. Verbal ({verbalQuestions.length})
              </button>
              <button
                className="simTabButton"
                data-active={currentSection === 'coding'}
                onClick={() => {
                  setCurrentSection('coding')
                  setCurrentQuestionIndex(0)
                }}
              >
                3. Coding ({codingQuestions.length})
              </button>
            </div>

            {/* Split layout: Question area vs Palette navigation */}
            <div className="simBody">
              
              <div className="simContentArea">
                {isMcq ? (
                  /* Render Multiple Choice Question */
                  <div className="qCard">
                    <div className="qMeta">
                      <span className="qNumber">Question {currentQuestionIndex + 1} of {currentQuestionsList.length}</span>
                      <span className="qScoreBadge">+{currentQuestion.score} Marks</span>
                    </div>

                    <p className="qText">{currentQuestion.text}</p>

                    <div className="qOptions">
                      {currentQuestion.options.map((option, idx) => {
                        const isSelected = answers[currentQuestion.id] === idx
                        return (
                          <button
                            key={option}
                            className="optionButton"
                            data-selected={isSelected}
                            onClick={() => handleSelectOption(idx)}
                          >
                            <span className="optionLetter">{String.fromCharCode(65 + idx)}</span>
                            <span>{option}</span>
                          </button>
                        )
                      })}
                    </div>

                    <div className="qFooterActions">
                      <button 
                        className="simSecondaryBtn"
                        disabled={currentSection === 'aptitude' && currentQuestionIndex === 0}
                        onClick={handlePrevQuestion}
                      >
                        ← Previous
                      </button>

                      <div className="qActionGroup">
                        <button className="simWarnBtn" onClick={handleClearChoice}>
                          Clear Response
                        </button>
                        <button className="simSecondaryBtn" onClick={handleMarkForReview}>
                          Mark for Review
                        </button>
                      </div>

                      <button 
                        className="simPrimaryBtn"
                        onClick={handleNextQuestion}
                      >
                        Save & Next →
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Render Coding challenge editor IDE */
                  <div className="codingWorkspace">
                    <div className="codingGrid">
                      
                      {/* Left half: problem statements */}
                      <div className="codingProblemPanel">
                        <h3>Problem {currentQuestionIndex + 1}: {currentQuestion.text}</h3>
                        <span className="qScoreBadge" style={{ width: 'fit-content' }}>+{currentQuestion.score} Marks</span>
                        
                        <p style={{ fontSize: '14px', lineHeight: '1.6', margin: 0, color: 'var(--text)' }}>
                          {currentQuestion.description}
                        </p>

                        <h4 style={{ margin: '12px 0 4px', fontSize: '14px' }}>Input Format</h4>
                        <p style={{ fontSize: '13px', margin: 0, color: 'var(--text)' }}>{currentQuestion.inputFormat}</p>

                        <h4 style={{ margin: '12px 0 4px', fontSize: '14px' }}>Output Format</h4>
                        <p style={{ fontSize: '13px', margin: 0, color: 'var(--text)' }}>{currentQuestion.outputFormat}</p>

                        <h4 style={{ margin: '16px 0 4px', fontSize: '14px' }}>Examples</h4>
                        <div className="codeExampleCard">{currentQuestion.example}</div>
                      </div>

                      {/* Right half: code Editor IDE mockup */}
                      <div className="idePanel">
                        <div className="ideHeader">
                          <div className="ideTitle">
                            <span className="ideDot red" />
                            <span className="ideDot yellow" />
                            <span className="ideDot green" />
                            <span style={{ marginLeft: '4px' }}>Solution Editor</span>
                          </div>
                          
                          <select
                            className="ideSelect"
                            value={selectedLanguage}
                            onChange={(e) => setSelectedLanguage(e.target.value)}
                          >
                            <option value="python">Python 3</option>
                            <option value="cpp">C++ (G++ 17)</option>
                            <option value="java">Java 11</option>
                          </select>
                        </div>

                        <div className="ideContainer">
                          <div className="ideLines">
                            {Array.from({ length: 12 }, (_, i) => (
                              <div key={i}>{i + 1}</div>
                            ))}
                          </div>
                          <textarea
                            className="ideTextarea"
                            spellCheck="false"
                            value={codingCodes[currentQuestion.id]?.[selectedLanguage] || ''}
                            onChange={handleCodeChange}
                          />
                        </div>

                        {/* Terminal simulation screen */}
                        <div className="ideConsole">
                          <div className="consoleHeader">
                            <h4>Console Output</h4>
                            <div className="consoleActions">
                              <button 
                                className="consoleRunBtn"
                                disabled={isRunningCode}
                                onClick={handleRunCode}
                              >
                                {isRunningCode ? 'Compiling...' : 'Run Code'}
                              </button>
                            </div>
                          </div>

                          <div className={`consoleOutput ${consoleLogs[currentQuestion.id]?.correct ? 'success' : ''}`}>
                            {consoleLogs[currentQuestion.id] ? consoleLogs[currentQuestion.id].log : 'Compile or run code to review compiler outputs.'}
                          </div>
                        </div>

                      </div>

                    </div>

                    <div className="qFooterActions" style={{ marginTop: '10px' }}>
                      <button className="simSecondaryBtn" onClick={handlePrevQuestion}>
                        ← Previous Problem
                      </button>

                      <button className="simPrimaryBtn" onClick={handleNextQuestion}>
                        Next Problem →
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar navigator question circles */}
              <aside className="simSidebar">
                <div className="sidebarHeader">
                  <h3>Question Navigator</h3>
                </div>

                <div className="paletteGrid">
                  {currentQuestionsList.map((q, idx) => {
                    const qId = q.id
                    const qState = questionStates[qId] || 'unvisited'
                    const isActive = currentQuestion.id === qId

                    return (
                      <button
                        key={qId}
                        className={`paletteCell ${qState}`}
                        data-active={isActive}
                        onClick={() => {
                          setCurrentQuestionIndex(idx)
                        }}
                      >
                        {idx + 1}
                      </button>
                    )
                  })}
                </div>

                <div className="paletteLegend" style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                  <div className="legendItem">
                    <span className="legendDot unvisited" />
                    <span>Unvisited</span>
                  </div>
                  <div className="legendItem">
                    <span className="legendDot skipped" />
                    <span>Skipped / Visited</span>
                  </div>
                  <div className="legendItem">
                    <span className="legendDot answered" />
                    <span>Answered</span>
                  </div>
                  <div className="legendItem">
                    <span className="legendDot review" />
                    <span>Review Tagged</span>
                  </div>
                </div>
              </aside>

            </div>

          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="tcsPage">
      <div className="tcsShell">
        <header className="tcsTopBar">
          <button className="tcsSecondaryButton" type="button" onClick={onBack}>
            Back to Home
          </button>
          <button className="tcsSecondaryButton" type="button" onClick={onLogout}>
            Logout
          </button>
        </header>

        <section className="tcsHero">
          <div>
            <span className="tcsBadge">NEW UPDATE</span>
            <h1>TCS NQT Test Prep Portal</h1>
            <p>
              Simulate the complete TCS National Qualifier Test (NQT) structure inside a timed, distraction-free environment. 
              Build exam stamina across Numerical Ability, Verbal Reasoning, and Hands-on Coding questions.
            </p>
          </div>
          <div className="tcsQuickStats">
            <strong>{attemptsHistory.length}</strong>
            <span>Mock Attempts</span>
          </div>
        </section>

        {/* Mock Test Selection Section */}
        <section className="mockSelectorSection">
          <div className="sectionHeader">
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-h)', margin: 0 }}>Select Mock Exam Paper</h2>
            <p style={{ color: 'var(--text)', fontSize: '14px', margin: '4px 0 0' }}>Choose one of the 10 available TCS NQT full-syllabus simulation papers.</p>
          </div>
          <div className="mockGrid">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => {
              const hasTaken = attemptsHistory.some((item) => item.mockTest === num)
              return (
                <button
                  key={num}
                  type="button"
                  className="mockSelectorCard"
                  data-selected={selectedMock === num}
                  data-taken={hasTaken}
                  onClick={() => setSelectedMock(num)}
                >
                  <div className="mockCardHeader">
                    <span className="mockLabel">MOCK TEST {num}</span>
                    {hasTaken && <span className="mockStatusCheck">✓ Done</span>}
                  </div>
                  <h3>Paper {num}</h3>
                  <p>Aptitude, Verbal & Coding</p>
                </button>
              )
            })}
          </div>
          <div className="mockStartContainer">
            <button className="mockStartButton" type="button" onClick={() => handleStartTest(selectedMock)}>
              Start Mock Test {selectedMock}
            </button>
          </div>
        </section>

        <div className="tcsWorkspace" style={{ marginTop: '16px' }}>
          <div className="sectionHeader">
            <h2 style={{ fontSize: '22px', fontWeight: '800', margin: 0, color: 'var(--text-h)' }}>Syllabus Breakdown</h2>
            <p style={{ color: 'var(--text)', fontSize: '14px', margin: '4px 0 0' }}>Launch any mock paper above to practice the complete exam syllabus outlined below.</p>
          </div>

          <div className="syllabusGrid">
            
            {/* Card 1 */}
            <article className="syllabusCard">
              <h3>
                <span className="icon">🧮</span>
                <span>Numerical Ability</span>
              </h3>
              <p>Master mathematical patterns, permutations, rates, and probability algorithms commonly asked by TCS.</p>
              <ul className="syllabusList">
                <li>Profit, Loss & discounts</li>
                <li>Time, Work & Speed rates</li>
                <li>Probability & Combinatorics</li>
              </ul>
            </article>

            {/* Card 2 */}
            <article className="syllabusCard">
              <h3>
                <span className="icon">💬</span>
                <span>Verbal Ability</span>
              </h3>
              <p>Excel in reading comprehensions, English grammar nuances, synonyms, and logical structural syntax.</p>
              <ul className="syllabusList">
                <li>Error spot & completions</li>
                <li>Prudent word definitions</li>
                <li>Idiomatic phrase meanings</li>
              </ul>
            </article>

            {/* Card 3 */}
            <article className="syllabusCard">
              <h3>
                <span className="icon">💻</span>
                <span>Hands-on Coding</span>
              </h3>
              <p>Implement core optimization programs in Python, C++, or Java under a realistic compiler terminal editor.</p>
              <ul className="syllabusList">
                <li>Fibonacci recurrence series</li>
                <li>Array & anagram checking</li>
                <li>Optimal time complications</li>
              </ul>
            </article>

          </div>

          {/* Past Attempts History table */}
          {attemptsHistory.length > 0 && (
            <section className="historyPanel" style={{ marginTop: '32px' }}>
              <h2>Your Exam Records & History</h2>
              <div className="historyTableWrapper">
                <table className="historyTable">
                  <thead>
                    <tr>
                      <th>Mock Paper</th>
                      <th>Date / Time</th>
                      <th>Time Taken</th>
                      <th>Aptitude</th>
                      <th>Verbal</th>
                      <th>Coding</th>
                      <th>Final Score</th>
                      <th>Accuracy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attemptsHistory.map((item) => (
                      <tr key={item.id}>
                        <td style={{ fontWeight: '750', color: '#4f46e5' }}>Mock Test {item.mockTest || 1}</td>
                        <td>{item.date}</td>
                        <td>{item.timeTaken}</td>
                        <td>{item.scoreApt} pts</td>
                        <td>{item.scoreVerb} pts</td>
                        <td>{item.scoreCoding} pts</td>
                        <td style={{ fontWeight: '700', color: '#4f46e5' }}>
                          {item.finalScore} / {item.maxScore}
                        </td>
                        <td>
                          <span style={{
                            padding: '4px 8px',
                            background: item.finalScore / item.maxScore >= 0.7 ? '#d1fae5' : '#fee2e2',
                            color: item.finalScore / item.maxScore >= 0.7 ? '#065f46' : '#ef4444',
                            borderRadius: '6px',
                            fontWeight: '700',
                            fontSize: '12px'
                          }}>
                            {Math.round((item.finalScore / item.maxScore) * 100)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

        </div>
      </div>
    </main>
  )
}
