import React from 'react'

const Button = ({
  children,
  type = 'button',
  bgColor = '',
  textColor = '',
  className = "",
  ...props
}) => {
  return (
    <button
      className={`${bgColor} ${textColor} ${className}`.trim()}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button