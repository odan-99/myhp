// 'use client' は、このコンポーネントがクライアントサイドで動作することを示すNext.jsの宣言です。
// このコンポーネント自体はインタラクティブな要素を含みませんが、将来的に再生ボタンの制御などを追加する可能性を考慮し、
// また、iframeのような外部リソースを埋め込む場合はクライアントコンポーネントとすることが一般的です。
'use client';

// このコンポーネント専用のCSSスタイルをインポートします。
import styles from './VideoPlayer.module.css';

// このコンポーネントが受け取るプロパティ(props)の型を定義します。
interface VideoPlayerProps {
  youtubeId: string; // 表示したいYouTube動画のID
}

/**
 * YouTube動画を埋め込み表示するためのコンポーネントです。
 * @param youtubeId - 表示したいYouTube動画のIDを文字列で渡します。
 */
export default function VideoPlayer({ youtubeId }: VideoPlayerProps) {
  // このコンポーネントが画面に表示するHTML構造を返します。
  return (
    // videoContainerクラスを適用したdivでiframeを囲むことで、アスペクト比を保ったままレスポンシブに対応させます。
    <div className={styles.videoContainer}>
      {/* iframeを使ってYouTubeの埋め込みプレイヤーを表示します */}
      <iframe
        // YouTubeの埋め込み用URLを生成します。
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title="YouTube video player" // スクリーンリーダーなどが参照するタイトル
        frameBorder="0" // フレームの境界線を消す
        // 埋め込みプレイヤーで許可する機能を指定します。
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen // フルスクリーン表示を許可する
      ></iframe>
    </div>
  );
}
