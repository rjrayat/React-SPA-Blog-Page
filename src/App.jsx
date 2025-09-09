import { useState } from 'react'
import './App.css'
import Blogs from './components/blogs/blogs'
import Bookmarks from './components/bookmarks/bookmarks'
import Header from './components/header/header'

function App() {

  const [bookMarks, setBookMarks] = useState([])
  const [timeReading, setTimeReading] = useState(0)

  const handleAddToBookMark = blog => {
      const NewBookMark = [...bookMarks, blog]
      setBookMarks(NewBookMark) 
  }

  const handleTimeReading = (time, id) => {
    const newTime = timeReading + time
    setTimeReading(newTime)

    const remainingBookmakrs = bookMarks.filter(bookMarks => bookMarks.id !== id )
    setBookMarks(remainingBookmakrs)
  }
  return (
    <>
      <Header></Header>
      <div className='md:flex mx-20 mt-10 rounded '> 
        <Blogs 
          handleAddToBookMark ={handleAddToBookMark}
          handleTimeReading ={handleTimeReading}
        
        ></Blogs>
        <Bookmarks 
          markedBooks= {bookMarks} 
          totalTimeReading ={timeReading}
          ></Bookmarks>
      </div>
    </>
  )
}

export default App
