"use client";

import Link from "next/link";
import styles from "./SiteHeader.module.css";

const NAV = [{ href: "/", label: "홈" }];

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark} aria-hidden>
            P
          </span>
          <span className={styles.brandText}>
            PT Shop
            <span className={styles.brandSub}>솔루션</span>
          </span>
        </Link>
        <nav className={styles.nav} aria-label="주요 메뉴">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
