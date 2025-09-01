
import React from 'react'

export const Sidebar: React.FC = () => {
  const icons = ['home', 'user', 'message', 'calendar', 'folder', 'time', 'dollar']
  return (
    <div className="sidebar panel" style={{backgroundColor:"rgba(20, 62, 111, 1)"}}>
      {icons.map((name) => (
        <div key={name} className="icon-btn">
          <i className={`bx bx-${name}`}></i>
        </div>
      ))}
    </div>
  )
}
