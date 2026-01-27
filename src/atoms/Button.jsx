import PropTypes from 'prop-types';
import styles from './Button.module.css';
function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
  style = {},
  type = 'button',
  ...rest 
}){
  const variantClass = variant === 'primary' ? '' : styles[variant];
   const sizeClass = size === 'md' ? '' : styles[size];
   const fullWidthClass = fullWidth ? styles.fullWidth : ''; 
  return (
    <button
    type={type}
       className={`${styles.button} ${variantClass} ${sizeClass} ${fullWidthClass} ${className}`}
     onClick={onClick}
    disabled={disabled}
    style={style}
      aria-disabled={disabled}
    {...rest} 
    >
      {children} 
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  style: PropTypes.object,
  type: PropTypes.oneOf(['button', 'submit', 'reset']), 
};

export default Button;
