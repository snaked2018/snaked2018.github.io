export default function SectionHeading({ index, label, title, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
      <div className="flex flex-col gap-3.5">
        <p className="font-mono text-xs tracking-[0.08em] text-rr-faint">
          ({index}) {label}
        </p>
        <h2 className="text-[clamp(40px,5vw,72px)] font-normal leading-none tracking-[-0.045em]">{title}</h2>
      </div>
      {children}
    </div>
  );
}
