import React, { useId } from 'react'

const Select = React.forwardRef(({
    label,
    options = [],
    className = '',
    error,
    helperText,
    required = false,
    placeholder = 'Select an option',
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
            <select 
                className={`input-field ${error ? 'border-red-500 focus:ring-red-500' : ''} ${className}`}
                ref={ref}
                id={id}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
                {...props}
            >
                <option value="" disabled>
                    {placeholder}
                </option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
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

Select.displayName = 'Select'

export default Select
