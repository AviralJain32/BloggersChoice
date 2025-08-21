import React, { useId } from 'react'

const Input = React.forwardRef(({
    label,
    type = 'text',
    className = '',
    error,
    helperText,
    required = false,
    ...props
}, ref) => {
    const id = useId()
    
    return (
        <div className='w-full'>
            {label && (
                <label 
                    className='block text-sm font-medium text-secondary-700 mb-2' 
                    htmlFor={id}
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <input 
                type={type} 
                className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
                ref={ref}
                id={id}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
                {...props}
            />
            {error && (
                <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
            {helperText && !error && (
                <p id={`${id}-helper`} className="mt-1 text-sm text-secondary-500">
                    {helperText}
                </p>
            )}
        </div>
    )
})

Input.displayName = 'Input'

export default Input
