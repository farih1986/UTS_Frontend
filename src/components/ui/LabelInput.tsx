type LabelInputProps = {
  children: React.ReactNode;
};

const LabelInput = ({
  children,
}: LabelInputProps) => {
  return (
    <label className="font-semibold text-sm">
      {children}
    </label>
  );
};

export default LabelInput;