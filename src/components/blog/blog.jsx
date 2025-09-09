
const Blog = ({blogs, handleAddToBookMark, handleTimeReading}) => {


    const {id, cover_img, author_img, author_name, reading_duration, posted_date, title, hash_tag } = blogs
  return (
    <div className=" shadow-sm mb-4 rounded-xl bg-white p-2">
        
        <img className="w-full object-cover rounded-xl" src={cover_img} alt="" />

        <div className="flex justify-between items-center">
            <div className="flex  my-4 ">
                <img className="h-12 rounded-full" src={author_img} alt="" />
                <div className="mx-4">
                    <h2 className="font-bold">{author_name} </h2>
                    <p className="text-gray-500 text-sm"> {posted_date}</p>
                </div>
            </div>
            <div>
                <span> {reading_duration} min read </span>
                <button onClick={() =>handleAddToBookMark(blogs)}><i class="fa-regular fa-bookmark"></i></button>
            </div>
        </div>

        <h3 className="text-xl font-bold">{title}</h3>
        {
            hash_tag.map((hash , idx) => <span key={idx} className="mr-2 text-gray-500 text-sm">{hash}</span>)
        }
        <br />
        <button onClick={()=>handleTimeReading(reading_duration, id)} className="cursor-pointer mt-4 text-purple-500">Mark as read</button>

    </div>
  )
}

export default Blog
// {
//     "blogs": {
//         "cover_img": "https://picsum.photos/800/400?random=1",
//         "author_img": "https://randomuser.me/api/portraits/men/32.jpg",
//         "author_name": "Arman Hossain",
//         "posted_date": "2025-09-01",
//         "reading_duration": "5 min read",
//         "title": "Mastering React Hooks in 2025",
//         "hash_tag": [
//             "#React",
//             "#JavaScript",
//             "#Frontend"
//         ]
//     }
// }