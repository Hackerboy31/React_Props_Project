import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id = "right" className='h-full flex rounded-4xl scroll-smooth flex-nowrap overflow-x-auto gap-10 p-6 w-2/3'>
        {props.users.map(function(user, index) {
            return <RightCard key={index} idx={index} image = {user.img} intro ={user.intro} tag = {user.tag} color = {user.color} />
        })}
    </div>
  )
}

export default RightContent
