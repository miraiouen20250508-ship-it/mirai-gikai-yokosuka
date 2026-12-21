import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} トップへ`}>
          {/* 独自ロゴ（港と波を模した簡易マーク）。チームみらいのロゴは使わない */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            role="img"
            aria-label="港と波のマーク"
            className="brand-mark"
          >
            <path d="M6 14 L24 3 L42 14 L35 14 L24 8 L13 14 Z" fill="var(--primary)" />
            <path d="M17 20 L31 20 L30 33 L27 33 L27 25 L21 25 L21 33 L18 33 Z" fill="var(--accent)" />
            <path d="M4 38 Q14 32 24 38 Q34 44 44 38 L44 44 Q34 50 24 44 Q14 38 4 44 Z" fill="var(--primary)" />
          </svg>
          <span>{SITE_NAME}</span>
        </Link>
        <nav aria-label="サイト内案内">
          <ul className="nav-list">
            <li>
              <Link href="/#sessions">会議ごとの議案・質問</Link>
            </li>
            <li>
              <Link href="/#members">議員名簿</Link>
            </li>
            <li>
              <Link href="/about">このサイトについて</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
