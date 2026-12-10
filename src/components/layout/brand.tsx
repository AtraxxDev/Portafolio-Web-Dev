import Image from 'next/image';
import Link from 'next/link';
import avatar from '@/assets/images/atraxxdev-avatar.webp';
import { profile } from '@/content/profile';

export function Brand() {
  return (
    <Link
      href="/"
      aria-label={`${profile.alias}, inicio`}
      className="inline-flex size-11 shrink-0 rounded-lg"
    >
      <Image
        src={avatar}
        alt=""
        width={44}
        height={44}
        className="rounded-lg object-cover"
      />
    </Link>
  );
}
