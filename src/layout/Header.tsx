
import React from 'react'
import "./Header.scss";
import searchIcon from "../assets/recruit-crm-logo.png"

export const Header: React.FC = () => {
  return (
    <div className="panel header">
      <div className="search">
        <i className='bx bx-search'></i>
        <input placeholder="Search Pipedrive"/>
        <div>
          <img src={searchIcon} alt="search helper" className="search-img" />
        </div>
        
        
      </div>
      
      <button className="btn-ghost" ><i className='bx bx-plus'></i></button>
      <button className="btn ghost" style={{border:"1px solid #F5F5DC", borderRadius:"50%"}}><i className='bx bx-gift' ></i></button>
      <button className="btn ghost" style={{border:"1px solid #F5F5DC", borderRadius:"50%"}}><i className='bx bx-envelope'></i></button>
      <button className="btn ghost" style={{border:"1px solid #F5F5DC", borderRadius:"50%"}}><i className='bx bx-bell'></i></button>
      
      <div className="avatar" style={{width: 36, height: 36}}>P</div>
    </div>
  )
}
