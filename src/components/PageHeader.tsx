type Props = {
  title: string;
  subtitle?: string;
};

export default function PageHeader({ title, subtitle }: Props) {
  return (
    <div className="wrap pt-16 pb-12 md:pt-24 md:pb-16">
      <h1 className="max-w-[24ch] text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-balance sm:text-5xl">
        {title}
      </h1>
      {subtitle && <p className="mt-6 max-w-[60ch] text-lg leading-7 text-fg-2">{subtitle}</p>}
    </div>
  );
}
