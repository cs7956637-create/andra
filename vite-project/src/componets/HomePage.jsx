
import imgo from "../assets/images/andra.png"


function HomePage() {
  return(
  <div>
    <div>
      <nav className=" bg-[#FB3640] ">   

         <div class="container mx-auto px-5 py-3 flex justify-between items-center">
         
            <div className="flex gap-1">
               <img src={imgo} alt=""  className="w-[40px] cursor-pointer"/>
            
            <a href="#" class="text-2xl mt-1 font-sans font-bold tracking-wider">ANDHRA <span class="text-yellow-300">PRADESH</span></a>
            </div>
            <div className="hidden md:flex space-x-8 font-medium">
                <a href="#home" className="hover:text-yellow-200 transition">Home</a>
                <a href="#about" className="hover:text-yellow-200 transition">About</a>
                <a href="#temples" className="hover:text-yellow-200 transition">Temples</a>
                <a href="#food" className="hover:text-yellow-200 transition">Food</a>
            </div>
            
        </div>
      </nav>
    </div>
  </div>
  )
  
}
export default HomePage;