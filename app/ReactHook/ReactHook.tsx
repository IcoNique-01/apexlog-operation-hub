"use client";

import { useState, useEffect, useRef } from "react";
import { useInView, motion, useAnimation } from "framer-motion";

const ReactHook = () => {
  const [count, setCount] = useState(0);
  const test = useRef(null);
  const isInView = useInView(test);
  const control = useAnimation();

  useEffect(() => {
    if (isInView) {
      control.start("visible");
    }
  }, [isInView]);

  useEffect(() => {
    console.log("Current count:", count);
  }, [count]);

  return (
    <div className="w-dvw h-dvh flex justify-center items-center gap-8">
      <motion.button
        ref={test}
        initial="hidden"
        animate={control}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
        onClick={() => setCount(count - 1)}
        disabled={count === 0}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="py-2 px-4 rounded-full bg-emerald-600 hover:bg-emerald-600/60 cursor-pointer text-slate-700 font-extrabold"
      >
        Decrease
      </motion.button>
      <span className="text-7xl">{count}</span>
      <button
        onClick={() => setCount(count + 1)}
        className="py-2 px-4 rounded-full bg-emerald-600 hover:bg-emerald-600/60 cursor-pointer ease-in-out duration-300 text-slate-700 font-extrabold"
      >
        Increase
      </button>
    </div>
  );
};

export default ReactHook;
