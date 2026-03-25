import React from 'react'

const Food = () => {
  return (
    <div>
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
    </div>
  )
}

export default Food