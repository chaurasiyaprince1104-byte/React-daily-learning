import React from 'react'
import style from  './Header.module.css'
const Header = () => {
  return (
    <div className={style.header}>
      <h3>prince tech</h3>
      <button className={style.btn}>register</button>
    </div>
  )
}

export default Header
