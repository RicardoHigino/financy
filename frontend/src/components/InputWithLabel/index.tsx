import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { Label } from "../ui/label";

interface InputWithLabelProps {
  readonly label: string
  readonly id: string
  readonly type: string
  readonly placeholder?: string
  readonly value: string
  readonly onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  readonly required?: boolean
  readonly IconLeft?: React.ReactNode
  readonly IconRight?: React.ReactNode
  readonly info?: string
  readonly disabled?: boolean
}

export function InputWithLabel({
  label,
  id,
  type,
  placeholder,
  value,
  onChange,
  required = false,
  IconLeft,
  IconRight,
  info,
  disabled = false,
}: InputWithLabelProps) {
  return (
    <div className="w-full flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <InputGroup className="h-12">
        <InputGroupInput
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            className="h-12"
            disabled={disabled}
        />
        {IconLeft && (
          <InputGroupAddon>
            {IconLeft}
          </InputGroupAddon>
        )}
        {IconRight && (
          <InputGroupAddon align="inline-end">
            {IconRight}
          </InputGroupAddon>
        )}
      </InputGroup>
      {info && <p className="text-sm text-gray-500">{info}</p>}
  </div>)
}