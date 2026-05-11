import { TextInput } from "@mantine/core";
import { useController, type UseControllerProps } from "react-hook-form";

type PhoneInputProps<T extends object> = UseControllerProps<T> & {};

export function PhoneInput<T extends object>({ ...props }: PhoneInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({ ...props });
  return (
    <TextInput
      {...field}
      value={formatValue(String(field.value ?? ""))}
      onChange={(e) => {
        const sanitizedValue = sanitizeValue(e.target.value);
        field.onChange(sanitizedValue);
      }}
      error={error && error.message}
    />
  );
}

function formatValue(phone: string) {
  if (!phone || phone.length > 11) return phone;

  const withSpaces = [
    phone.at(0),
    phone.slice(1, 4),
    phone.slice(4, 7),
    phone.slice(7, 9),
    phone.slice(9, 11),
  ].join(" ");

  const trimmed = withSpaces.trimEnd();
  if (trimmed.at(0) === "7") {
    return `+${trimmed}`;
  }
  return trimmed;
}

function sanitizeValue(value: string) {
  return value.replace(/[^\d]/g, "");
}
