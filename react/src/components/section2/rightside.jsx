import React from 'react'

const Rightside = (props) => {
  return (
    <div className='main'>
       <div className='main-inner'>

       <img className="image-of-profficial" src={props.image} alt="" />

       <div className='id'>
        <h2 className='tag1'>{props.number}</h2>
        <div>
          <p className='text-main'>
          {props.intro}
          </p>
        
        <div>
        <button className='btn-main'>{props.tag}</button>
       </div>
        </div>
       </div>
       </div>
       
    </div>
  )
}

export default Rightside
