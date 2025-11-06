import React from 'react'

const EnhancedInput = ({ 
  icon: Icon, 
  label, 
  description,
  className = "", 
  size = "default", // "sm", "default", "lg"
  ...props 
}) => {
  const sizeClasses = {
    sm: "py-2 px-3 text-sm",
    default: "py-3 px-4 text-base", 
    lg: "py-4 px-5 text-lg"
  }

  const iconSizes = {
    sm: "h-4 w-4",
    default: "h-5 w-5",
    lg: "h-6 w-6"
  }

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-vintage-brown mb-2">
          {Icon && <Icon className={`inline ${iconSizes[size]} mr-2`} />}
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && !label && (
          <Icon className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${iconSizes[size]} text-vintage-olive`} />
        )}
        <input
          {...props}
          className={`
            input-field ${sizeClasses[size]}
            ${Icon && !label ? 'pl-10' : ''}
          `}
        />
      </div>
      {description && (
        <p className="text-sm text-vintage-brown/70 mt-2">
          {description}
        </p>
      )}
    </div>
  )
}

export default EnhancedInput