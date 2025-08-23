import React, { useState, useRef, useEffect } from 'react';

const CustomDropdown = ({ 
  value, 
  onChange, 
  options, 
  placeholder = "Select option",
  id,
  name,
  ariaLabel,
  className = "",
  style = {}
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOptionClick = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const selectedOption = options.find(option => option.value === value);

  return (
    <div 
      ref={dropdownRef}
      className={`custom-dropdown ${className}`}
      style={{ position: 'relative', ...style }}
    >
      {/* Dropdown Button */}
      <button
        type="button"
        id={id}
        name={name}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="custom-dropdown-button"
        onClick={() => setIsOpen(!isOpen)}
                 style={{
           padding: '10px ',
           borderRadius: '20px',
           border: '2px solid',
           fontSize: '14px',
           fontWeight: '600',
           background: 'transparent',
           color: 'inherit',
           cursor: 'pointer',
           transition: 'all 0.3s ease',
           position: 'relative',
           minWidth: '120px',
           paddingRight: '45px',
           display: 'flex',
           alignItems: 'center',
           justifyContent: 'space-between',
           outline: 'none'
         }}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        
        {/* Custom Arrow */}
        <div 
          className="custom-dropdown-arrow"
          style={{
            width: 0,
            height: 0,
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderTop: '6px solid currentColor',
            transition: 'transform 0.3s ease',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
          }}
        />
      </button>

      {/* Dropdown Options */}
      {isOpen && (
        <div 
          className="custom-dropdown-options"
          role="listbox"
          style={{
            position: 'relative',
            top: '100%',
            left: 0,
            right: 0,
            background: '#1f2937',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            marginTop: '8px',
            padding: '8px 0',
            zIndex: 10000,
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(20px)',
            maxHeight: '200px',
            overflowY: 'auto'
          }}
        >
          {options.map((option) => (
            <div
              key={option.value}
              role="option"
              aria-selected={option.value === value}
              className="custom-dropdown-option"
              onClick={() => handleOptionClick(option.value)}
                             style={{
                 padding: '10px ',
                 cursor: 'pointer',
                 color: 'white',
                 fontSize: '14px',
                 fontWeight: '500',
                 transition: 'all 0.2s ease',
                 borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'space-between'
               }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
              }}
            >
              <span>{option.label}</span>
              {option.value === value && (
                <div 
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: '#22c55e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <span style={{ color: 'white', fontSize: '12px' }}>✓</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;
