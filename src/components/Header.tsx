// Next.jsのLinkコンポーネントをインポートします。ページ間の高速な画面遷移を実現します。
import Link from 'next/link';
// このコンポーネント専用のCSSスタイルをインポートします。
import styles from './Header.module.css';
// 設定ファイル(config.json)から著者名などの情報をインポートします。
import config from '@/data/config.json';

/**
 * サイトのヘッダーを表示するコンポーネントです。
 * すべてのページで共通して表示されます。
 */
export default function Header() {
  // このコンポーネントが画面に表示するHTML構造を返します。
  return (
    <header className={styles.header}>
      {/* ロゴ部分。クリックするとトップページに戻ります。 */}
      <div className={styles.logo}>
        <Link href="/">{config.author}</Link>
      </div>
      {/* ナビゲーションメニュー */}
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/portfolio">Portfolio</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
