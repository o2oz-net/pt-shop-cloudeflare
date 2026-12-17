import Link from "next/link";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.brandTitle}>PT Shop</p>
          <p className={styles.brandDesc}>
            솔루션 상품을 둘러보고 주문하는 쇼핑몰입니다.
          </p>
        </div>
        <div className={styles.cols}>
          <div className={styles.col}>
            <span className={styles.colTitle}>둘러보기</span>
            <Link href="/" className={styles.colLink}>
              홈
            </Link>
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span>© {year} PT Shop</span>
        </div>
      </div>
    </footer>
  );
}
