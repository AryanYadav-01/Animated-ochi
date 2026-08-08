import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";
import { motion } from "framer-motion";

export const LandingPage = () => {
  
  return (
    <div data-scroll data-scroll-section data-scroll-speed ="-.3"className="w-full h-screen bg-zinc-900 pt-1 text-white">
      {/* Hero Text */}
      <div className="textstructure mt-52 px-20">
        {["We create", "Eye Opening", "Presentations"].map((item, index) => {
          return (
            <div className="masker" >
              <div className="w-fit flex overflow-hidden">
                {index === 1 && (
                  <motion.div initial={{width:0}}
                   animate={{width:"9vw"}} 
                   transition={{ease:[0.76,0,0.24,1],duration:1}}
                    
                   className=" mr-2 w-[9vw] h-[5.7vw]  bg-green-500  rounded-md -top-[1.2vw] "></motion.div>
                )}

                <h1 className="uppercase text-[7.5vw] leading-[6vw] tracking-tighter font-['Founders_Grotesk'] font-bold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="border-t-[1px] border-zinc-800 mt-20 flex justify-between items-center py-5 px-20">
        {[
          "For public and private companies",
          "From the first pitch to IPO",
        ].map((item, index) => (
          <p
            key={index}
            className="text-md font-light tracking-tight leading-none"
          >
            {item}
          </p>
        ))}

        {/* Start Button */}
        <div className="start flex items-center gap-4">
          <button className="px-5 py-2 border border-zinc-400 rounded-full uppercase text-sm font-light">
            Start the Project
          </button>

          <div className="w-10 h-10 border border-zinc-400 rounded-full flex items-center justify-center">
            <span className="rotate-45">
              <FaArrowUpLong />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;