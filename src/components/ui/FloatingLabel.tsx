import { useId, useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

type CommonProps = {
  label: string;
  multiline?: boolean;
};

type Props = CommonProps &
  (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

export function FloatingLabel(props: Props) {
  const id = useId();
  const { label, multiline, ...rest } = props;
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const floating = focused || hasValue;

  const sharedClass =
    "peer block w-full border-b bg-transparent pb-2 pt-6 font-sans text-[15px] text-text-primary placeholder-transparent transition-colors duration-300 focus:outline-none";
  const borderStyle: React.CSSProperties = {
    borderColor: focused ? "var(--primary)" : "var(--text-muted)",
    borderBottomWidth: "1px",
  };

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          id={id}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          rows={(rest as TextareaHTMLAttributes<HTMLTextAreaElement>).rows ?? 6}
          className={sharedClass + " resize-none"}
          style={borderStyle}
          onFocus={(e) => {
            setFocused(true);
            (rest as TextareaHTMLAttributes<HTMLTextAreaElement>).onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            setHasValue(!!e.target.value);
            (rest as TextareaHTMLAttributes<HTMLTextAreaElement>).onBlur?.(e);
          }}
          onChange={(e) => {
            setHasValue(!!e.target.value);
            (rest as TextareaHTMLAttributes<HTMLTextAreaElement>).onChange?.(e);
          }}
          placeholder={label}
        />
      ) : (
        <input
          id={id}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          className={sharedClass}
          style={borderStyle}
          onFocus={(e) => {
            setFocused(true);
            (rest as InputHTMLAttributes<HTMLInputElement>).onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            setHasValue(!!e.target.value);
            (rest as InputHTMLAttributes<HTMLInputElement>).onBlur?.(e);
          }}
          onChange={(e) => {
            setHasValue(!!e.target.value);
            (rest as InputHTMLAttributes<HTMLInputElement>).onChange?.(e);
          }}
          placeholder={label}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 font-mono uppercase transition-all duration-300"
        style={{
          top: floating ? 0 : 24,
          fontSize: floating ? 10 : 13,
          letterSpacing: "0.18em",
          color: focused ? "var(--primary)" : "var(--text-muted)",
        }}
      >
        {label}
      </label>
    </div>
  );
}
