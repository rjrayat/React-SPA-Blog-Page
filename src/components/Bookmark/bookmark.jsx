const Bookmark = ({marked}) => {
  return (
    <div className="bg-white my-3 shadow-sm rounded-lg h-20 p-2 flex ">
       <img className="h-[auto] w-[100px]" src={marked.cover_img} alt="" />
        <h3 className="ml-2 text-lg font-bold">{marked.title}</h3>
        
    </div>
  )
}

export default Bookmark