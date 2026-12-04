import React from "react";
import Leftside from "./leftside";
import Rightside from "./rightside";


const Section2 = (props) => {
  return (
    <div className="main-section-2">
      <Leftside />
      
      {props.user.map(function(elem){
       return <Rightside image={elem.img} intro={elem.intro} number={elem.number} tag={elem.tags}/>
      })}
      
    </div>
  );
};

export default Section2;
