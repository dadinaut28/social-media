export function Button({ className, content, onClick, disabled }) {
  return (
    <button
      disabled={disabled ? disabled : false}
      className={className}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
