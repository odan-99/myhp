// ページのメタ情報(タイトルや説明)を設定するためのMetadata型をインポートします。
import type { Metadata } from 'next';
// このページ専用のCSSスタイルをインポートします。
import styles from './Contact.module.css';
// 設定ファイル(config.json)から著者名や連絡先メールアドレスなどの情報をインポートします。
import config from '@/data/config.json';

/**
 * このページのメタ情報を設定します。
 */
export const metadata: Metadata = {
  title: 'Contact', // ページのタイトル
  description: `Get in touch with ${config.author}`, // ページの説明
};

/**
 * お問い合わせページを表示するコンポーネントです。
 */
export default function ContactPage() {
  // このコンポーネントが画面に表示するHTML構造を返します。
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Contact Me</h1>
      <p className={styles.lead}>
        {/* I'm は I'm のように ' (アポストロフィ) を使うとエラーになるため、I&apos;m と記述します。 */}
        I&apos;m available for freelance projects. If you have a project in mind, or just want to say hello, feel free to send me an email.
      </p>
      
      {/* `mailto:` を使うと、クリックしたときにメーラーが起動します。 */}
      <a href={`mailto:${config.contactEmail}`} className={styles.emailLink}>
        {/* 設定ファイルから読み込んだメールアドレスを表示します。 */}
        {config.contactEmail}
      </a>

      <h2 className={styles.socialTitle}>You can also find me on</h2>
      {/* SNSリンクのセクション */}
      <div className={styles.socialLinks}>
        {/* 
          設定ファイル(config.json)に各SNSのURLが設定されている場合のみ、リンクを表示します。
          target="_blank" rel="noopener noreferrer" は、リンクを新しいタブで開き、セキュリティを確保するためのお決まりの書き方です。
        */}
        {config.social.x && <a href={config.social.x} target="_blank" rel="noopener noreferrer">X</a>}
        {config.social.youtube && <a href={config.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>}
        {config.social.instagram && <a href={config.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
      </div>
    </div>
  );
}
