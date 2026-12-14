import React, { useState } from 'react'

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="main flex justify-between bg-white items-center">
      <div className="brand-name">
        <h3 className="text-2xl text-red-500">Radhe Cooking</h3>
      </div>
      <div className="page-tags flex gap-5 items-center text-2xl ">

        <a href="">Home</a>
        <a href="">Explore</a>
        <a href="">Course</a>
        <a href="">About</a>

        <div role="search" style={{display: 'flex',alignItems: 'center',gap: '6px',width: '200px',height: '45px',padding: '0 10px',borderRadius: '999px',background:"linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(242, 242, 246, 0.78) 100%)",borderRight: "1px solid rgb(0 0 0 / 40%)",borderLeft: "1px solid rgb(0 0 0 / 40%)",boxShadow:"inset 0 2px 1px rgba(255,255,255,0.98), inset 0 -2px 1px rgba(255,255,255,0.85), 0 0px 1px rgba(42,29,22,0.5)",}}>
          <img src="https://img.icons8.com/?size=100&id=59878&format=png&color=5a5a5a"  className='h-7'/>
          <input type="text"value={searchQuery}onChange={(e) => setSearchQuery(e.target.value)}placeholder="Search techniques, recipes..."
            style={{width: '100%',border: 0,background: 'transparent',fontSize: '14px',color: '#2a1d16',outline: 'none',}}/>
        </div>
        {/* <a href="">Pofile</a> */}
        <img src="https://img.icons8.com/?size=100&id=Sa6n43euOIas&format=png&color=000000" alt="PP" className='h-14'/>
      </div>
    </div>
  )
}

export default Navbar