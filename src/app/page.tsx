import styles from "./page.module.css";

const areas = [
  {
    title: "상품",
    desc: "솔루션 카탈로그와 상세 페이지가 이 영역에 들어갑니다.",
  },
  {
    title: "주문",
    desc: "장바구니와 결제 흐름을 같은 App Router 아래에 둡니다.",
  },
  {
    title: "회원",
    desc: "로그인·마이페이지는 src/lib 의 토큰과 API 클라이언트를 사용합니다.",
  },
];

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={`${styles.eyebrow} fadeUp`}>솔루션 쇼핑몰</p>
          <h1 className={`${styles.brandName} fadeUp`}>PT Shop</h1>
          <p className={`${styles.headline} fadeUp`}>
            상품을 고르고, 주문하고, 다시 확인하는 곳
          </p>
          <p className={`${styles.subline} fadeUp`}>
            화면은 이 셸 위에 이어서 붙입니다. 스타일은 CSS Modules와 전역
            토큰만 사용합니다.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="sectionHeading">이어서 채울 영역</h2>
          <p className="sectionSub">
            폴더는 waste-home과 같이 app, components, lib, content로 나뉘어
            있습니다.
          </p>
          <div className={styles.grid}>
            {areas.map((item) => (
              <article key={item.title} className={`card ${styles.card}`}>
                <p className={styles.cardTitle}>{item.title}</p>
                <p className={styles.cardDesc}>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
