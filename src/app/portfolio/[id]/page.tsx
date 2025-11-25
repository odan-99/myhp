// Next.jsのnotFound関数をインポートします。データが見つからない場合に404ページを表示するために使います。
import { notFound } from 'next/navigation';
// ページのメタ情報(タイトルや説明)を設定するためのMetadata型をインポートします。
import type { Metadata } from 'next';
// ページ間を高速に遷移するためのLinkコンポーネントをインポートします。
import Link from 'next/link';
// ポートフォリオのデータ(portfolio.json)をインポートします。
import portfolio from '@/data/portfolio.json';
// 設定ファイル(config.json)をインポートします。
import config from '@/data/config.json';
// YouTube動画を再生するための自作コンポーネントをインポートします。
import VideoPlayer from '@/components/VideoPlayer';
// このページ専用のCSSスタイルをインポートします。
import styles from './PortfolioDetail.module.css';

/**
 * generateStaticParams関数: 動的ルーティングのページを事前に静的生成するための設定です。
 * Next.jsは、ビルド時にこの関数を実行し、返されたIDのリストに基づいて各詳細ページ(/portfolio/1, /portfolio/2など)を事前に生成します。
 * これにより、ユーザーがアクセスしたときに高速にページを表示できます。
 */
export async function generateStaticParams() {
  // portfolio.jsonの各データからidを持つオブジェクトの配列を作成して返します。
  return portfolio.map((item) => ({
    id: item.id,
  }));
}

/**
 * generateMetadata関数: 各詳細ページのメタ情報(タイトルや説明)を動的に生成します。
 * @param params URLのパラメータ({ id: '1' }など)が含まれています。
 */
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  // URLのidに一致するポートフォリオのデータを検索します。
  const item = portfolio.find((p) => p.id === params.id);

  // データが見つからない場合は、ページのタイトルを'Not Found'にします。
  if (!item) {
    return {
      title: 'Not Found',
    };
  }

  // データが見つかった場合は、その作品のタイトルと説明をメタ情報として返します。
  return {
    title: item.title,
    description: `${item.title} - a project by ${config.author}`,
  };
}

/**
 * ポートフォリオ詳細ページを表示するコンポーネントです。
 * @param params URLのパラメータ({ id: '1' }など)が含まれています。Next.jsが自動的に渡してくれます。
 */
export default function PortfolioDetailPage({ params }: { params: { id: string } }) {
  // URLのidに一致するポートフォリオのデータを検索します。
  const item = portfolio.find((p) => p.id === params.id);

  // データが見つからない場合は、notFound()を呼び出して404ページを表示します。
  if (!item) {
    notFound();
  }

  // このコンポーネントが画面に表示するHTML構造を返します。
  return (
    <div>
      {/* 作品のタイトル */}
      <h1 className={styles.title}>{item.title}</h1>
      {/* 作品の日付 */}
      <p className={styles.date}>{new Date(item.date).toLocaleDateString()}</p>
      
      {/* 動画プレイヤーセクション */}
      <div className={styles.videoSection}>
        {/* VideoPlayerコンポーネントにYouTubeのIDを渡して動画を表示します */}
        <VideoPlayer youtubeId={item.youtubeId} />
      </div>

      {/* 作品の説明エリア */}
      <div className={styles.description}>
        {item.description}
      </div>

      {/* ポートフォリオ一覧ページに戻るためのリンク */}
      <Link href="/portfolio" className={styles.backLink}>
        &larr; Back to Portfolio
      </Link>
    </div>
  );
}
