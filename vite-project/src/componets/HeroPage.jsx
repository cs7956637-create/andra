import tirupathi from "../assets/images/tirupati.jpg"
import temple from "../assets/images/temple.jpg"
import karnool from "../assets/images/karnool.jpg"
import durgama from "../assets/images/durgamma.jpg"
import putharekulu from "../assets/images/putharekulu.jpg"
import Gongura from "../assets/images/gongura.jpg"
import pesarattu from "../assets/images/pesarattu.jpg"

function HeroPage(){
    return(
        <div className=""> 


                <div className="relative h-screen flex items-center justify-center bg-cover bg-center mt-2 scroll-m-1" style={{
                 backgroundImage:`url(${temple})`,
                 }}>
               <div class="text-center text-white px-7 mb-20">
            <h1 class="text-5xl md:text-7xl font-extrabold mb-5 mt-3 text-blue-500">The Essence of Andhra</h1>
            <p class="text-xl md:text-2xl mb-8 bg-blue-600">Discover the Land of Spicy Flavors and Ancient Souls.</p>
            <a href="https://tourism.ap.gov.in/" class="bg-yellow-400 text-orange-900 px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-300 transition">Explore More</a>
                  </div>
                 </div>
                    <div className=" ">
                       <h1 className="mt-3 text-3xl font-bold text-orange-600 mb-6 border-b-4 border-yellow-400 inline-block">About Andhra Pradesh</h1>
                        <p class="text-lg leading-relaxed mb-4">
                    Known as the "Rice Bowl of India," Andhra Pradesh is a state defined by its 974km coastline, the majestic Eastern Ghats, and a rich history spanning millennia. 
                </p>
                 <p class="text-lg leading-relaxed">
                    In 2026, the state continues to lead as a spiritual hub and a growing "Quantum Valley" in Amaravati, balancing deep-rooted traditions with futuristic innovation. From the "Grand Canyon" at Gandikota to the misty coffee plantations of Araku, there is a story in every corner.
                </p>
                    </div>

        <br></br>
    {/* temples */}
    <h1 className="text-center text-6xl font-bold text-gray-800 uppercase">Famous temples</h1>
    <div className="h-3/4 w-[100%] flex justify-center mt-10  overflow-hidden shadow-md hover:shadow-3xl transition ">
       <div className="w-[80%]  rounded-2xl" >
        <img src={tirupathi} className=" rounded-xl w-[100%] "/>
         <div className="bg-slate-300">
            <h1 className="text-3xl font-extrabold">Tirumala Venkateswara</h1>
         <p>The world's<mark> richest temple</mark> and the spiritual heartbeat of the state, located atop the seven hills of Tirumala.</p>
         <span className="text-orange-600 font-semibold">Chittoor District</span>
         </div>
    
       </div>

    </div> 
    {/* smaple-temple */}
     <div className="h-3/4 w-[100%] flex justify-center mt-10  overflow-hidden shadow-md hover:shadow-3xl transition ">
       <div className="w-[80%]  rounded-2xl" >
        <img src={karnool} className=" rounded-xl  w-[100%]"/>
         <div className="bg-slate-300">
            <h1 className="text-3xl font-extrabold">Mallikarjuna Swamy</h1>
         <p>One of the <mark>12 Jyotirlingas</mark>, this ancient temple is nestled in the lush Nallamala forests along the Krishna River.</p>
         <span className="text-orange-600 font-semibold">Kurnool District</span>
         </div>
    
       </div>

    </div> 
     {/* smaple-temple */}
     <div className="h-3/4 w-[100%] flex justify-center mt-10  overflow-hidden shadow-md hover:shadow-3xl transition ">
       <div className="w-[80%]  rounded-2xl" >
        <img src={durgama} className=" rounded-xl w-[100%] "/>
         <div className="bg-slate-300">
            <h1 className="text-3xl font-extrabold">Kanaka Durga Temple</h1>
         <p>A <mark>powerful hilltop shrine</mark> overlooking the city of Vijayawada and the Prakasam Barrage.</p>
         <span className="text-orange-600 font-semibold">Vijayawada</span>
         </div>
    
       </div>

    </div> 
 
{/* kichan of andra */}
<h1 className="text-center text-6xl font-bold text-gray-800 mt-10"> ANDRA KICHAN </h1>
  <div className=" flex justify-center h-2/3 mt-20 ">
    <div className=" w-[80%] ">
    <div  className="">
        <img src={putharekulu} alt="" className="h-2/3  rounded-lg" />
      <div className="bg-slate-400">
          <h1 className="text-4xl font-semibold text-center  rounded-lg">Pootharekulu</h1>
        <p>A paper-thin rice starch sweet from Atreyapuram, layered with sugar/jaggery and ghee.</p>
      </div>
    </div>

  </div>
  </div>
  {/* second */}
   <div className=" flex justify-center h-2/3 mt-20 ">
    <div className=" w-[80%] ">
    <div  className="">
        <img src={Gongura} alt="" className="h-2/3  rounded-lg" />
      <div className="bg-slate-400">
          <h1 className="text-4xl font-semibold text-center  rounded-lg">Gongura Pachadi</h1>
        <p>A tangy, spicy chutney made from Red Sorrel leaves. The true soul of an Andhra meal.</p>
      </div>
    </div>

  </div>
  </div>
  {/* third */}
                   <div className=" flex justify-center h-2/3 mt-20 ">
    <div className=" w-[80%] ">
    <div  className="">
        <img src={pesarattu} alt="" className="h-2/3  rounded-lg" />
      <div className="bg-slate-400">
          <h1 className="text-4xl font-semibold text-center  rounded-lg">Pesaratt</h1>
        <p>Made from whole green gram batter, often served with 'Upma' inside and ginger chutney.</p>
      </div>
    </div>

  </div>
  </div>

                 <footer>
                   
                 </footer>

        </div>
               
    )
}
export default HeroPage;