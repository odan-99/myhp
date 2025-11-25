// このコンポーネント専用のCSSスタイルをインポートします。
import styles from './Footer.module.css';
// 設定ファイル(config.json)からSNSのリンクや著者名などの情報をインポートします。
import config from '@/data/config.json';

/**
 * サイトのフッターを表示するコンポーネントです。
 * すべてのページで共通して表示されます。
 */
export default function Footer() {
  // 現在の西暦年を取得します。著作権表示に使います。
  const currentYear = new Date().getFullYear();

  // このコンポーネントが画面に表示するHTML構造を返します。
  return (
    <footer className={styles.footer}>
      {/* SNSリンクのセクション */}
      <div className={styles.socialLinks}>
        {/* 
          設定ファイルに各SNSのURLが設定されている場合のみ、リンクを表示します。
          target="_blank" rel="noopener noreferrer" は、リンクを新しいタブで開き、セキュリティを確保するためのお決まりの書き方です。
        */}
        {config.social.x && <a href={config.social.x} target="_blank" rel="noopener noreferrer">X</a>}
        {config.social.youtube && <a href={config.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>}
        {config.social.instagram && <a href={config.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
      </div>
      {/* 著作権表示のセクション */}
      <div className={styles.copyright}>
        {/* &copy; はコピーライトマーク(©)を表示するためのHTMLエンティティです。 */}
        &copy; {currentYear} {config.author}. All Rights Reserved.
      </div>
    </footer>
  );
}
