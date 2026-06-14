interface Props {
  label: string;
}

export function SkillTag({ label }: Props) {
  return (
    <span
      className="inline-flex items-center rounded-[2px] border bg-surface-2 px-3.5 py-1.5 font-sans text-[13px] text-text-secondary transition-colors duration-300 hover:border-primary hover:text-text-primary"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
    >
      {label}
    </span>
  );
}
