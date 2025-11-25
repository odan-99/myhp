// ページ間の高速遷移を可能にするLinkコンポーネント
import Link from 'next/link';
// ページメタ情報用の型
import type { Metadata } from 'next';
// ページ専用のスタイル
import styles from './Portfolio.module.css';
// 表示するポートフォリオデータ
import portfolio from '@/data/portfolio.json';

/**
 * ページのメタ情報を設定します。
 * ここで設定したtitleやdescriptionは、ブラウザのタブや検索エンジンの結果に表示されます。
 */
export const metadata: Metadata = {
  title: 'Portfolio', // ページのタイトル
  description: 'A collection of my video production work.', // ページの説明
};

/**
 * ポートフォリオ一覧ページを表示するコンポーネントです。
 */
export default function PortfolioPage() {
  // 最新順に並び替えて一覧表示
  const sortedPortfolio = [...portfolio].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // カードの色味を切り替えるための配列
  const palettes = [
    'linear-gradient(135deg, rgba(199,121,92,0.65), rgba(34,21,23,0.85))',
    'linear-gradient(135deg, rgba(111,91,133,0.65), rgba(25,20,31,0.85))',
    'linear-gradient(135deg, rgba(47,143,157,0.6), rgba(15,26,30,0.85))',
  ];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Selected Works</p>
        <h1>Portfolio</h1>
        <p className={styles.lead}>映像の空気を整えることを目的に、ブランド/アーティスト/プロダクト向けのフィルムを制作しています。</p>
      </header>

      <div className={styles.grid}>
        {sortedPortfolio.map((item, index) => (
          <Link href={`/portfolio/${item.id}`} key={item.id} className={styles.card}>
            <div
              className={styles.cardVisual}
              style={{ backgroundImage: palettes[index % palettes.length] }}
              aria-hidden
            />
            <div className={styles.cardMeta}>
              <span>{new Date(item.date).toLocaleDateString('ja-JP')}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
