import React from "react";
import img from "../assets/homepage.jpg";
import { TypeAnimation } from "react-type-animation";
function Home() {
  return (
    <>
      <div id="home" className="flex flex-col md:flex-row items-center justify-between px-6 md:px-8 py-10 md:py-16 relative scroll-mt-24">
        <div className="md:w-1/2 w-full text-gray-700 font-bold md:pl-8 mb-6 md:mb-0">
          <TypeAnimation
            sequence={[
              "Feel the Pace. Live the Motion.",
              1000,
              "Built to Move. Born for Motion.",
              1000,
              "Own the Moment. Own the Motion.",
              1000,
            ]}
            wrapper="span"
            speed={50}
            style={{ fontSize: "2em", display: "inline-block", lineHeight: 1.2 }}
            repeat={Infinity}
          />
          <p className="mt-3 text-sm md:text-base font-normal text-gray-600 max-w-xl">
            MOTION redefines what it means to move. We blend precision design
            with timeless comfort, creating sneakers that perform effortlessly
            and look flawless in every step. Minimal yet powerful, our
            collection celebrates motion as an art form — pure, intentional, and
            endlessly evolving
          </p>
        </div>
        <div className="md:w-1/2 w-full mt-2">
          <img
            src={img}
            alt="image"
            className="w-full h-auto object-cover rounded-2xl shadow-md"
          />
        </div>
      </div>
    </>
  );
}

export default Home;
