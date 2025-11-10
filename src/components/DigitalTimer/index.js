import { Component } from 'react'
import './index.css'

const initialState = {
  isTimerRunning: false,
  timerElapsedInSeconds: 0,
  timerLimitInMinutes: 25,
}

class DigitalTimer extends Component {
  state = initialState

  componentWillUnmount() {
    this.clearTimerInterval()
  }

  clearTimerInterval = () => clearInterval(this.intervalId)

  updateTimerLimit = increment => {
    this.setState(prevState => {
      const newLimit = prevState.timerLimitInMinutes + increment
      return newLimit >= 1 ? { timerLimitInMinutes: newLimit } : null
    })
  }

  onResetTimer = () => {
    this.clearTimerInterval()
    this.setState(initialState)
  }

  incrementTimerElapsedInSeconds = () => {
    this.setState(prevState => {
      const isTimerCompleted =
        prevState.timerElapsedInSeconds === prevState.timerLimitInMinutes * 60

      if (isTimerCompleted) {
        this.clearTimerInterval()
        return { isTimerRunning: false }
      }
      return { timerElapsedInSeconds: prevState.timerElapsedInSeconds + 1 }
    })
  }

  onStartOrPauseTimer = () => {
    this.setState(prevState => {
      if (prevState.timerElapsedInSeconds === prevState.timerLimitInMinutes * 60) {
        return { timerElapsedInSeconds: 0 }
      }

      if (!prevState.isTimerRunning) {
        this.intervalId = setInterval(this.incrementTimerElapsedInSeconds, 1000)
      } else {
        this.clearTimerInterval()
      }

      return { isTimerRunning: !prevState.isTimerRunning }
    })
  }

  renderTimerController = () => {
    const { isTimerRunning } = this.state
    const startOrPauseIconUrl = isTimerRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
    const startOrPauseAltText = isTimerRunning ? 'pause icon' : 'play icon'

    return (
      <div className="timer-controller-container">
        <button className="timer-controller-btn" onClick={this.onStartOrPauseTimer}>
          <img src={startOrPauseIconUrl} alt={startOrPauseAltText} />
          <p>{isTimerRunning ? 'Pause' : 'Start'}</p>
        </button>
        <button className="timer-controller-btn" onClick={this.onResetTimer}>
          <img src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png" alt="reset icon" />
          <p>Reset</p>
        </button>
      </div>
    )
  }

  getElapsedTimeInFormat = () => {
    const { timerLimitInMinutes, timerElapsedInSeconds } = this.state
    const remainingSeconds = timerLimitInMinutes * 60 - timerElapsedInSeconds
    const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, '0')
    const seconds = String(remainingSeconds % 60).padStart(2, '0')

    return `${minutes}:${seconds}`
  }

  renderTimerLimitController = () => {
    const { timerLimitInMinutes, timerElapsedInSeconds } = this.state
    const isDisabled = timerElapsedInSeconds > 0

    return (
      <div className="timer-limit-controller-container">
        <p>Set Timer Limit</p>
        <div className="timer-limit-controller">
          <button disabled={isDisabled} onClick={() => this.updateTimerLimit(-1)}>-</button>
          <p>{timerLimitInMinutes}</p>
          <button disabled={isDisabled} onClick={() => this.updateTimerLimit(1)}>+</button>
        </div>
      </div>
    )
  }

  render() {
    const { isTimerRunning } = this.state

    return (
      <div className="app-container">
        <h1>Digital Timer</h1>
        <div className="digital-timer-container">
          <div className="timer-display-container">
            <h1>{this.getElapsedTimeInFormat()}</h1>
            <p>{isTimerRunning ? 'Running' : 'Paused'}</p>
          </div>
          <div className="controls-container">
            {this.renderTimerController()}
            {this.renderTimerLimitController()}
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
