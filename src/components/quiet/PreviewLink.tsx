import Link from 'next/link';
import Image from 'next/image';
import s from './Quiet.module.css';

type Props = {
  href: string;
  name: string;
  logo?: string;
  image?: string;
  note?: string;
  handle?: string;
};

export default function PreviewLink({ href, name, logo }: Props) {
  const external = /^https?:/.test(href);
  const mark = logo && (
    <Image
      src={logo}
      alt=""
      width={15}
      height={15}
      unoptimized
      className={s.inlineLogo}
    />
  );

  return (
    <span className={s.inlineLink} data-preview-name={name}>
      {mark && <span className={s.brandPreviewTrigger}>{mark}</span>}
      {external ? (
        <a href={href} target="_blank" rel="noreferrer">
          <span>{name}</span>
        </a>
      ) : (
        <Link href={href}>
          <span>{name}</span>
        </Link>
      )}
    </span>
  );
}
