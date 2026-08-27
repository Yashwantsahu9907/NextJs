import React from 'react'

export default function ProductCard() {
  return (
   <figure className="bg-white rounded-lg shadow-md p-4">
    <img src="https://pinnacle-khaki.vercel.app/mediaFiles/Home%20page/Counter%20number/Construction%20Milestones%20at%20The%20Pinnacle%20Mohali/Building_tower.webp" alt="" />

    <h3 className='text-2xl py-2'>Product 1</h3>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis fugit ea illum optio? Delectus nesciunt nihil veniam neque explicabo rerum in reiciendis illo, nulla similique et sed, harum odio quod.</p>

    <button className='bg-brand text-white px-4 py-2 rounded'>Read more</button>
   </figure>
  )
}
