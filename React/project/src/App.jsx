import React from 'react'
import Section1 from './components/Section1/Section1'

const App = () => {

  const users = [
    {
      img: 'https://plus.unsplash.com/premium_photo-1668485968527-44367af58087?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Creative UI designer with four years of experience building mobile-first  products.',
      color: 'bg-blue-500',
      tag: 'Satisfied'
    },
    {
     img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
     intro: 'Frontend developer focused on React applications, performance optimization, and building scalable solutions.',
     color: 'bg-green-500',
     tag: 'Underserved' 
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1683134150961-4c11a2d6f0bd?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Full stack developer experienced in building REST APIs and modern web applications.',
      color: 'bg-red-500',
      tag: 'Underbanked'
    }
  ]

  return (
    <div>
      <Section1 users = {users} />
    </div>
  )
}

export default App
