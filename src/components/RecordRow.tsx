import Icon from "./Icon";

type Props = {
  href: string;
  date: string;
  title: string;
  detail?: string;
  meta: string;
};

/** One dated, linked entry. Articles, talks and press all use it, so the columns line up site-wide. */
export default function RecordRow({ href, date, title, detail, meta }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-[1fr_16px] gap-x-6 gap-y-1 border-b border-line py-4 md:grid-cols-[88px_1fr_200px_16px]"
    >
      <span className="col-start-1 font-mono text-xs leading-6 text-fg-3">{date}</span>
      <span className="col-start-1 md:col-start-2">
        <span className="block font-medium leading-6 text-fg transition-colors group-hover:text-accent">{title}</span>
        {detail && <span className="mt-1 block max-w-[60ch] text-sm leading-5 text-fg-2">{detail}</span>}
      </span>
      <span className="col-start-1 text-sm leading-6 text-fg-3 md:col-start-3">{meta}</span>
      <Icon
        name="arrow-up-right"
        className="col-start-2 row-start-1 mt-1 text-fg-3 transition-colors group-hover:text-accent md:col-start-4"
      />
    </a>
  );
}
