import React from 'react'

const Container = ({children}) => {
  return (
    <div className='w-full max-w-7xl mx-auto px-4'>{children}</div>
  )
}

export default Container

// container is used to give fixed width of content so it wont take full width 