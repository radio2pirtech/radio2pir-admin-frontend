import { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor?: string;
  error?: string;
  required?: boolean;
  help?: string;
  children: ReactNode;
  className?: string;
}

export default function FormField({
  label,
  htmlFor,
  error,
  required = false,
  help,
  children,
  className = ""
}: FormFieldProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {children}

      {help && (
        <p className="text-xs text-slate-500">{help}</p>
      )}

      {error && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <span className="text-xs">⚠️</span>
          {error}
        </p>
      )}
    </div>
  );
}
