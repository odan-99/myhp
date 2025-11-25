// Next.jsからMetadata型をインポートします。これはページのメタ情報(タイトルや説明)を定義するために使います。
import type { Metadata } from "next";
// Googleフォントの'Inter'をインポートします。Next.jsがフォントの最適化を自動で行ってくれます。
import { Inter } from "next/font/google";
// サイト全体に適用されるグローバルなCSSファイルをインポートします。
import "./globals.css";
// ヘッダーコンポーネントをインポートします。
import Header from "@/components/Header";
// フッターコンポーネントをインポートします。
import Footer from "@/components/Footer";
// 設定ファイル(config.json)をインポートします。サイト名や著者名などが含まれています。
import config from "@/data/config.json";

// 'Inter'フォントを'latin'サブセットで読み込みます。
const inter = Inter({ subsets: ["latin"] });

/**
 * サイト全体のメタ情報を設定します。
 * この設定はすべてのページに共通で適用され、各ページで個別に上書きすることも可能です。
 */
export const metadata: Metadata = {
  title: {
    default: config.siteName, // デフォルトのページタイトル (例: "My Portfolio")
    template: `%s | ${config.siteName}`, // 各ページでタイトルが設定された場合のテンプレート (例: "About | My Portfolio")
  },
  description: `Portfolio of ${config.author}, ${config.jobTitle}`, // サイト全体の説明文
};

/**
 * ルートレイアウトコンポーネントです。
 * すべてのページで共通の骨格(HTML, bodyタグなど)となり、子要素(children)として各ページの内容が描画されます。
 * @param children - 各ページコンポーネント(page.tsx)の内容がここに入ります。
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // HTMLの言語を日本語('ja')に設定します。
    <html lang="ja">
      {/* bodyタグに'Inter'フォントのクラス名を適用します。 */}
      <body className={inter.className}>
        {/* すべてのページで共通のヘッダーを表示します。 */}
        <Header />
        {/* mainタグの中に、各ページの内容(children)を描画します。 */}
        <main>{children}</main>
        {/* すべてのページで共通のフッターを表示します。 */}
        <Footer />
      </body>
    </html>
  );
}
