import styles from './Button.module.css';

// Reusable button: text arrives as children, behaviour arrives as props
function Button({ children, onClick, disabled = false }) {
  return (
    <button className={styles.button} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
