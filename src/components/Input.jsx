import React, { forwardRef, useId } from 'react'

function Input({ label, type = "text", className = "", ...props }, ref) {
    const id = useId();
    // If `register()` from react-hook-form was spread into props it will include a `ref`.
    // Prefer that ref (registerRef) but fall back to the forwarded ref.

    return (
        <div className='w-full'>
            {label && (
                <label htmlFor={id}>{label}</label>
            )}
            <input
                id={id}
                type={type}
                ref={ref}
                className={className}
                {...props}
            />
        </div>
    )
}


export default forwardRef(Input);

// forwardRef is used to pass a ref from the parent component
// to the actual <input> element inside this custom Input component.
//
// Normally, refs only work on HTML elements like <input>, <button>, etc.
// If a parent writes:
//
// const inputRef = useRef();
// <Input ref={inputRef} />
//
// React doesn't know which element inside <Input> should receive the ref.
// forwardRef solves this by forwarding the ref to the <input>.
//
// This allows the parent component to directly access the input,
// for example to:
// - focus the input -> inputRef.current.focus()
// - clear the input
// - select text
// - read the DOM element

// ######################################################


// useId() generates a unique id for this input.
//
// The generated id is used to connect the <label> and <input>:
//
// <label htmlFor={id}>...</label>
// <input id={id} />
//
// This improves accessibility because clicking the label
// automatically focuses the corresponding input.
//
// Since every Input component gets its own unique id,
// we don't have to manually create ids or worry about duplicates.