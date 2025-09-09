import { useEffect, useState } from "react"
import Blog from "../blog/blog"

const Blogs = ({handleAddToBookMark, handleTimeReading}) => {

    const [blogs, setBlog] =  useState([])

    useEffect (() => {
        fetch("data.json")
        .then(res => res.json())
        .then(data => setBlog(data) )

    }, [])

  return (
    <div className="md:w-2/3 p-4">
      {
         blogs.map((items, idx) => <Blog 
         key={idx} 
         handleAddToBookMark={handleAddToBookMark} 
         handleTimeReading = {handleTimeReading}
         blogs ={items}
         
         
         ></Blog>)

      }
    </div>
  )
}

export default Blogs