import { AnimatePresence } from 'framer-motion'
import { useCallback, useState, useEffect } from 'react'
import './App.css'
import Bubble from './bubble'
import BubbleInput from './bubble-input'
import Chat from './chat'
import useMessages from './use-messages'
import { SketchPicker } from 'react-color'

function App() {
  const [messages, addMessage] = useMessages([])
  const [newMessage, setNewMessage] = useState('')
  const [fillColour, setFillColour] = useState(() => {
    return localStorage.getItem('bubbleFillColour') || '#e6e5eb'
  })
  const [strokeColour, setStrokeColour] = useState(() => {
    return localStorage.getItem('bubbleStrokeColour') || '#000000'
  })
  const [bubbleTimeout, setBubbleTimeout] = useState(() => {
    const saved = localStorage.getItem('bubbleTimeout')
    return saved ? parseInt(saved) : 5000
  })
  const [fontFamily, setFontFamily] = useState(() => {
    return localStorage.getItem('bubbleFontFamily') || 'Montserrat Variable'
  })

  useEffect(() => {
    localStorage.setItem('bubbleFillColour', fillColour)
  }, [fillColour])

  useEffect(() => {
    localStorage.setItem('bubbleStrokeColour', strokeColour)
  }, [strokeColour])

  useEffect(() => {
    localStorage.setItem('bubbleTimeout', bubbleTimeout.toString())
  }, [bubbleTimeout])

  useEffect(() => {
    localStorage.setItem('bubbleFontFamily', fontFamily)
  }, [fontFamily])

  const handleSubmit = useCallback(
    (bubbleHeight: number) => {
      if (newMessage.length > 0) {
        addMessage({
          id: +new Date(),
          text: newMessage,
          height: bubbleHeight,
          timeout: bubbleTimeout
        })
        setNewMessage('')
      }
    },
    [newMessage, messages]
  )

  const handleFillColourChange = (color: { hex: string }) => {
    setFillColour(color.hex)
    console.log(color)
  }

  const handleStrokeColourChange = (color: { hex: string }) => {
    setStrokeColour(color.hex)
    console.log(color)
  }

  const lastMessage = messages[messages.length - 1]
  const dy = lastMessage ? lastMessage.height : 0

  const handleBubbleTimeoutIncrease = () => {
    setBubbleTimeout(bubbleTimeout + 500)
  }

  const handleBubbleTimeoutDecrease = () => {
    setBubbleTimeout(bubbleTimeout - 500)
  }

  return (
    <div className="App">
      <Chat>
        <AnimatePresence>
          {messages.map(m => (
            <Bubble
              key={m.id}
              id={m.id}
              dy={dy}
              fillColour={fillColour}
              strokeColour={strokeColour}
              fontFamily={fontFamily}
            >
              {m.text}
            </Bubble>
          ))}
        </AnimatePresence>
        <BubbleInput
          value={newMessage}
          onChange={setNewMessage}
          onSubmit={handleSubmit}
          fillColour={fillColour}
          strokeColour={strokeColour}
          fontFamily={fontFamily}
        />
      </Chat>

      <div className="picker">
        <p>Fill</p>
        <SketchPicker color={fillColour} onChange={handleFillColourChange} />
        <p>Stroke</p>
        <SketchPicker
          color={strokeColour}
          onChange={handleStrokeColourChange}
        />
        <p>Bubble Timeout (Miliseconds)</p>
        <div>
          <button onClick={handleBubbleTimeoutDecrease}>-</button>
          <input
            type="number"
            value={bubbleTimeout}
            onChange={({ target: { value } }) => {
              const num = Number(value)
              if (!isNaN(num) && num > 0) {
                setBubbleTimeout(num)
              }
            }}
          />
          <button onClick={handleBubbleTimeoutIncrease}>+</button>
        </div>
        <p>Font Family</p>
        <select
          value={fontFamily}
          onChange={({ target: { value } }) => setFontFamily(value)}
          style={{ width: '200px', padding: '5px' }}
        >
          <option value="Montserrat Variable">Montserrat (Default)</option>
          <option value="American Typewriter">American Typewriter</option>
          <option value="Avenir Next">Avenir Next</option>
          <option value="Baskerville">Baskerville</option>
          <option value="Bebas Neue">Bebas Neue</option>
          <option value="Big Caslon">Big Caslon</option>
          <option value="Bodoni MT">Bodoni MT</option>
          <option value="Bradley Hand">Bradley Hand</option>
          <option value="Brush Script MT">Brush Script MT</option>
          <option value="Chalkduster">Chalkduster</option>
          <option value="Comic Sans MS">Comic Sans MS</option>
          <option value="Copperplate">Copperplate</option>
          <option value="Courier">Courier</option>
          <option value="Courier New">Courier New</option>
          <option value="Didot">Didot</option>
          <option value="Futura">Futura</option>
          <option value="Garamond">Garamond</option>
          <option value="Georgia">Georgia</option>
          <option value="Hoefler Text">Hoefler Text</option>
          <option value="Impact">Impact</option>
          <option value="Marker Felt">Marker Felt</option>
          <option value="Optima">Optima</option>
          <option value="Palatino">Palatino</option>
          <option value="Papyrus">Papyrus</option>
          <option value="Phosphate">Phosphate</option>
          <option value="Rockwell">Rockwell</option>
          <option value="SignPainter">SignPainter</option>
          <option value="Snell Roundhand">Snell Roundhand</option>
          <option value="Times New Roman">Times New Roman</option>
          <option value="Zapfino">Zapfino</option>
        </select>
      </div>
    </div>
  )
}

export default App
