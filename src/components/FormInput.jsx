export const FormInput = ({
  label,
  className,
  placeholder,
  value,
  handleInputChange,
  errorText,
}) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={label}
        className="text-sm block font-semibold text-gray-700 mb-3"
      >
        {label}
      </label>
      <div className="relative">
        <input
          type="text"
          className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 bg-white/50 backdrop-blur-sm ${className} ${
            errorText
              ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
              : "border-gray-200 hover:border-gray-300"
          }`}
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
        />
        {errorText && (
          <div className="absolute -bottom-6 left-0 flex items-center text-red-500 text-sm">
            {errorText}
          </div>
        )}
      </div>
    </div>
  );
};

export const TextArea = ({
  label,
  id,
  rows,
  cols,
  className,
  value,
  handleInputChange,
  errorText,
}) => {
  return (
    <div className="space-y-2">
      <label
        htmlFor={label}
        className="text-sm block font-semibold text-gray-700 mb-3"
      >
        {label}
      </label>
      <div className="relative">
        <textarea
          name={id}
          id={id}
          rows={rows}
          cols={cols}
          placeholder=" "
          className={`w-full px-4 py-4 border-2 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 bg-white/50 backdrop-blur-sm ${className} ${
            errorText
              ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
              : "border-gray-200 hover:border-gray-300"
          }`}
          value={value}
          onChange={handleInputChange}
        >
          {value}
        </textarea>
        {errorText && (
          <div className="absolute -bottom-6 left-0 flex items-center text-red-500 text-sm">
            {errorText}
          </div>
        )}
      </div>
    </div>
  );
};
