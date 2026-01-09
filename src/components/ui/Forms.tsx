import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/classnames';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-abc-fg">
          {label}
        </label>
      )}
      <input
        className={cn(
          'w-full px-4 py-2 border border-abc-border rounded-md bg-abc-bg text-abc-fg',
          'focus:outline-none focus:ring-2 focus:ring-abc-green focus:border-transparent',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className, ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-abc-fg">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          'w-full px-4 py-2 border border-abc-border rounded-md bg-abc-bg text-abc-fg',
          'focus:outline-none focus:ring-2 focus:ring-abc-green focus:border-transparent',
          'resize-y min-h-[120px]',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className, ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-abc-fg">
          {label}
        </label>
      )}
      <select
        className={cn(
          'w-full px-4 py-2 border border-abc-border rounded-md bg-abc-bg text-abc-fg',
          'focus:outline-none focus:ring-2 focus:ring-abc-green focus:border-transparent',
          error && 'border-red-500',
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

interface RadioGroupProps {
  label?: string;
  name: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange: (value: string) => void;
  error?: string;
}

export function RadioGroup({ label, name, options, value, onChange, error }: RadioGroupProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2 text-abc-fg">
          {label}
        </label>
      )}
      <div className="space-y-2">
        {options.map((option) => (
          <label key={option.value} className="flex items-center cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              className="mr-3 w-4 h-4 text-abc-green focus:ring-abc-green"
            />
            <span className="text-sm">{option.label}</span>
          </label>
        ))}
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

