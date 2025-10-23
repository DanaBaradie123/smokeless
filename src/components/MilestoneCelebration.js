import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";

const MilestoneCelebration = ({ daysSmokeFree }) => {
  const [show, setShow] = useState(false);
  useEffect(()=>{
    if([7,30,100,365].includes(daysSmokeFree)){
      setShow(true);
      const t=setTimeout(()=>setShow(false),5000);
      return ()=>clearTimeout(t);
    }
  },[daysSmokeFree]);
  if(!show) return null;
  return <Confetti numberOfPieces={300} />;
};

export default MilestoneCelebration;
