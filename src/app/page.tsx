// ページ間の高速遷移を実現するNext.js組み込みのリンクコンポーネント
import Link from 'next/link';
// ホームページ専用のスタイル
import styles from './Home.module.css';
// プロフィール情報
import config from '@/data/config.json';
// ポートフォリオデータ
import portfolio from '@/data/portfolio.json';

// 制作体制を説明するカードの内容
const capabilities = [
  {
    title: 'Concept / Direction',
    body: '企画段階から画の温度感を設計し、映像全体のトーンを決めます。',
  },
  {
    title: 'Filming',
    body: '少人数チームでの迅速な撮影から、照明/音声を含むフルパッケージまで柔軟に対応します。',
  },
  {
    title: 'Edit / Color',
    body: '映像編集・カラーグレーディング・音響補正を一気通貫で行い、質感を揃えます。',
  },
  {
    title: 'Delivery',
    body: '納品後のSNS最適化やバリエーションカットの追加制作もサポートします。',
  },
] as const;

// 日付表記を統一するためのフォーマッタ
const dateFormatter = new Intl.DateTimeFormat('ja-JP', {
  year: 'numeric',
  month: 'short',
});

export default function HomePage() {
  // 最新順に並べ替えて注目の3件だけを抽出
  const featuredWorks = [...portfolio]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  // グラデーションのバリエーション
  const gradients = [
    'linear-gradient(135deg, rgba(199,121,92,0.7), rgba(53,31,33,0.8))',
    'linear-gradient(135deg, rgba(83,69,118,0.7), rgba(26,21,34,0.85))',
    'linear-gradient(135deg, rgba(47,143,157,0.65), rgba(18,28,32,0.9))',
  ];

  return (
    <div className={styles.page}>
      {/* ヒーロー: 自己紹介＋世界観 */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.heroKicker}>Video Direction / Editing</p>
          <h1 className={styles.heroTitle}>
            {config.author}
            <br />
            {config.jobTitle}
          </h1>
          <p className={styles.heroBody}>
            静かなトーンの中に余白と温度差を残す映像づくりを軸に、ブランド・アーティスト・プロダクトの「後味」をデザインしています。
          </p>
          <div className={styles.heroActions}>
            <Link href="/portfolio" className={styles.primaryButton}>
              最近の制作を見る
            </Link>
            <Link href="/contact" className={styles.ghostButton}>
              撮影/編集の相談をする
            </Link>
          </div>
        </div>

        {/* 装飾的なグリッドとコピー */}
        <div className={styles.heroPanel}>
          <div className={styles.heroGrid}>
            <span className={styles.gridBadge}>Selected Cuts</span>
            <p className={styles.gridCopy}>
              撮影現場〜仕上げまでを一貫してコントロールし、光のグラデーションや黒の締まり具合を丁寧に調整しています。
            </p>
            <div className={styles.gridLine} />
          </div>
        </div>
      </section>

      {/* 得意領域の説明 */}
      <section className={styles.capabilities}>
        <div className={styles.sectionHeading}>
          <h2>Scope & Texture</h2>
          <p>プリプロから納品後のフィニッシングまで、映像制作の各フェーズを落ち着いたトーンでまとめ上げます。</p>
        </div>
        <div className={styles.capabilityList}>
          {capabilities.map((capability) => (
            <article className={styles.capabilityCard} key={capability.title}>
              <h3>{capability.title}</h3>
              <p>{capability.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 注目作品: 抽象的なグラデーションで雰囲気を表現 */}
      <section className={styles.featured}>
        <div className={styles.sectionHeading}>
          <h2>Featured Works</h2>
          <p>初回ヒアリング後は1〜2週間でボードを提示し、撮影/編集を通して一貫性のあるムードを設計します。</p>
        </div>
        <div className={styles.workList}>
          {featuredWorks.map((item, index) => (
            <Link href={`/portfolio/${item.id}`} key={item.id} className={styles.workCard}>
              <div
                className={styles.workVisual}
                style={{ backgroundImage: gradients[index % gradients.length] }}
                aria-hidden
              />
              <div className={styles.workMeta}>
                <span className={styles.workDate}>{dateFormatter.format(new Date(item.date))}</span>
                <h3 className={styles.workTitle}>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* お問い合わせ導線 */}
      <section className={styles.cta}>
        <h3>映像の雰囲気を落ち着かせたい、もしくは空気を変えたいときに。</h3>
        <p>大規模な撮影でも、最小チームでのアジャイルな制作でも対応しています。軽い相談でもお気軽にどうぞ。</p>
        <div className={styles.ctaActions}>
          <Link href="/contact" className={styles.primaryButton}>
            撮影/編集の相談をする
          </Link>
          <Link href="/portfolio" className={styles.ghostButton}>
            ポートフォリオをすべて見る
          </Link>
        </div>
      </section>
    </div>
  );
}
