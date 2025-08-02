import React from 'react'

function Error({error}) {
  return (
    <div>
        <p className='error' style={{marginBottom:"10px"}}>
            {error}
        </p>
    </div>
  )
}

export default Error