interface FormFieldProps {
  label: string;
  placeholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function FormField({
  label,
  placeholder,
  required,
  value = "",
  onChange,
  className = "",
}: FormFieldProps) {
  return (
    <label className={`flex flex-col gap-1 ${className}`}>
      <span className="text-base text-black leading-6">
        {label}
        {required && <span className="text-tripit-red">*</span>}
      </span>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full rounded border border-tripit-border-a11y px-4 py-[7px] text-base leading-6 text-black placeholder:text-tripit-grey outline-none focus:border-tripit-blue"
      />
    </label>
  );
}

interface TextAreaFieldProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function TextAreaField({
  label,
  placeholder,
  value = "",
  onChange,
}: TextAreaFieldProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-base text-black leading-6">{label}</span>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        rows={4}
        className="w-full resize-none rounded border border-tripit-border-a11y px-4 py-[7px] text-base leading-6 text-black placeholder:text-tripit-grey outline-none focus:border-tripit-blue"
      />
    </label>
  );
}
