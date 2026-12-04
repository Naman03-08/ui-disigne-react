import React from 'react'
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'


const App = () => {
  const users = [
    {
      img : "https://images.unsplash.com/photo-1762341104634-998bbee0ccba?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro : "Premium users, who have a stable income and are satisfied with the existing services.",
      number : 1,
      tags : "Satasfied"
    },
   {
      img : "https://plus.unsplash.com/premium_photo-1683133457579-baf5689d4d73?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro : "Regular customers, who frequently use online banking and prefer digital transactions",
      number : 2,
      tags : "Satasfied"
    },
    {
      img : "https://plus.unsplash.com/premium_photo-1661349653775-aaee1cc05de4?q=80&w=1286&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      intro : "Potential buyers, who have sufficient funds and are interested in exploring new products.",
      number : 3,
      tags : "unSatasfied"
    },
    // },
    // {
    //   img : "https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    //   intro : "Loyal customers, who have access to premium features and trust the current platform.",
    //   number : 4,
    //   tags : "feel-good"
    // },
    //  {
    //   img : "https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    //   intro : "Active users, who regularly purchase products and are satisfied with the overall experience.",
    //   number : 5,
    //   tags : "proceed"
    // },
    //  {
    //   img : "https://images.unsplash.com/photo-1573496547376-81418527a728?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    //   intro : "Existing customers, who have a reliable source of income and are interested in upgrading their current services.",
    //   number : 6,
    //   tags : "Good-to-Go"
    // }
  ]
  return (
    <div>
      <Section1 />
      <Section2 user={users}/>
      </div>
  )
}

export default App
