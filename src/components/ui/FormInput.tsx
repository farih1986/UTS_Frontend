type FormInputProps = {
  type?: string;
  value?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
  placeholder?: string;
};

const FormInput = ({
  type = "text",
  value,
  onChange,
  placeholder,
}: FormInputProps) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="border border-gray-300 rounded-lg px-3 py-2 w-full"
    />
  );
};

export default FormInput;