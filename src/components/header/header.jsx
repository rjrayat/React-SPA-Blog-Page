import profile from '../../assets/images/profile.png'
const Header = () => {
  return (
    <div className=' h-20 rounded-xl shadow-sm flex justify-between items-center mx-20 px-5'>
        <h3 className="text-2xl font-bold ">Knowledge Cafe </h3>
        <img src={profile} alt="" />
    </div>
  )
}

export default Header