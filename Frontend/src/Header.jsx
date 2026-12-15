import { Input } from "@/components/ui/input"
import { CiSearch } from "react-icons/ci";
import { Button } from "./components/ui/button";
import { FaRegMoon } from "react-icons/fa";
import { IoNotificationsOutline } from "react-icons/io5";
import { FaRegMessage } from "react-icons/fa6";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const Header = () => {
  return (
   <>
   <div className="flex items-center justify-end h-full " >
  
<div className="mr-10 flex gap-2 items-center justify-center ">
<Avatar className='size-12' >
  <AvatarImage src="https://github.com/shadcn.png" className='' />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
<div >
    <h1 className="font-sm">Lucky</h1>
    <p className="text-sm text-gray-400">Admin</p>
</div>
<div className="flex items-center justify-start mx-5 h-full gap-3 ">
 
 <Button variant='outline' className='rounded-full h-8 w-8 bg-gray-200 hover:bg-gray-500 cursor-pointer'><FaRegMoon /></Button>
 <Button variant='outline' className='rounded-full h-8 w-8 bg-gray-200 hover:bg-gray-500 cursor-pointer'><IoNotificationsOutline /></Button>
 <Button variant='outline' className='rounded-full h-8 w-8 bg-gray-200 hover:bg-gray-500 cursor-pointer'><FaRegMessage /></Button>
</div>
</div>
   </div>
 
   </>
  )
}

export default Header

