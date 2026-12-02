function Button({
  text,
  onClick,
  type = "button",
  className = ""
}) {
  return (
    <button
      className={`custom-button ${className}`}
      onClick={onClick}
      type={type}
    >
      {text}
    </button>
  );
}

export default Button;