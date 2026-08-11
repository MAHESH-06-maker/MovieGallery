import React, {useId, forwardRef } from 'react'

function Select({ label, options, className = "", ...props }, ref) {
    const id = useId();
    return(
        <div className='w-full'>
            {label && <label htmlFor={id} className=''>{label}</label>}
            <select {...props} className={className} id={id} ref={ref}>
                {options?.map((option)=>(
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    )
}
export default forwardRef(Select)