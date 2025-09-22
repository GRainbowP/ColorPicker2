import { useState } from 'react'
import './App.css'
import ColorPicker from './components/ColorPicker'
import ColorPreview from './components/ColorPreview';
import ColorInfo from './components/ColorInfo';

function App() {
  const [color, setColor] = useState("#000000");

  return (
    <div className='d-flex align-items-center justify-content-center'>
      <ColorPicker setcolor={setColor} />
      <ColorPreview color={color} />
      <ColorInfo color={color} />
    </div>
  )
}

export default App
