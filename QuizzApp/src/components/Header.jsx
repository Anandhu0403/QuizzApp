import React from 'react'
import { TbCloudComputing } from "react-icons/tb";
const Header = () => {
  return (
    <div>
        <header className='app-header'> 
            <TbCloudComputing style={{fontSize:"100px"}} />
            <h1>The React Quizz</h1>
        </header>
    </div>
  )
}

export default Header