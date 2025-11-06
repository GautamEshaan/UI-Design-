
import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'


const App = () => {

  const users =[
    {
      img:'https://images.unsplash.com/photo-1752170080668-fa46b5539cf4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=749',
      intro:'Focused developers working efficiently in a creative office setup, collaborating seamlessly with modern tools, achieving productivity, innovation, and satisfaction every day.',
      color:'blue',
      tag:'Satisfied'
    },
    {
      img:'https://images.unsplash.com/photo-1521898284481-a5ec348cb555?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'Dedicated professional analyzing data, striving to grow with limited resources, proving determination and skill can overcome technological and accessibility barriers.',
      color:'lightseagreen',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1579389083046-e3df9c2b3325?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'Innovators discussing digital finance solutions, empowering individuals without traditional banking, bridging technology gaps, and promoting financial.',
      color:'orange',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'Team deeply engaged in analyzing information, brainstorming innovative ideas, and developing strategic insights to truly understand user needs and behaviors effectively.',
      color:'yellow',
      tag:'Understand'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661306486457-f235f43c4eed?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'Focused professionals defining project goals, aligning ideas, refining processes, and setting a clear direction for successful teamwork and project development outcomes.',
      color:'pink',
      tag:'Define'
    }
  ]
  
  return (
    <div>
      <Section1  users={users}/>
      <Section2 /> 
    </div>
  )
}

export default App