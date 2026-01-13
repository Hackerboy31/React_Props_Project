import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='h-full w-80 shrink-0 overflow-hidden relative rounded-4xl bg-red-500'>
        <img className='h-full w-full object-cover' src={props.image} alt="" />
      <RightCardContent id={props.idx} color = {props.color} tag = {props.tag} intro = {props.intro} />
    </div>
  )
}

export default RightCard
