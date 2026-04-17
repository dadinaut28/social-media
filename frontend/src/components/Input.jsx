export function Input({
  id,
  className,
  type,
  placeholder,
  value,
  label,
  onChange,
}) {
  const defaultClassName = "border-1 border-gray-400 rounded-lg pl-2 py-1";
  const inputClassName = className ? className : defaultClassName;

  return (
    <label className="my-1.5 font-semibold block" htmlFor={id}>
      <span className="text-gray-500">{label}</span> <br />
      <input
        id={id}
        className={inputClassName}
        type={type ? type : "text"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
        }}
      />
    </label>
  );
}
