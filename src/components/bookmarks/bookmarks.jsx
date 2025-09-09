import Bookmark from "../bookmark/bookmark"

const Bookmarks = ({markedBooks, totalTimeReading}) => {

  return (
    <div className="md:w-1/3 p-4">
        
        <div className="h-20 bg-cyan-50 rounded-lg flex items-center my-4 p-4 border-2 border-purple-500">
          <h3 className="text-xl font-bold text-purple-500">Spent Time On Read : {totalTimeReading} </h3>
        </div>
        <div className="bg-cyan-50 p-4 rounded-lg shadow-md">
          <h3 className=" text-xl font-bold">Bookmarked Blogs : {markedBooks.length}</h3>
          {

            markedBooks.map((marked, idx) => <Bookmark key={idx} marked ={marked}>

            </Bookmark>)
          }
        </div>
    </div>
  )
}

export default Bookmarks