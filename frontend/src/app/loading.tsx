import styles from './loading.module.css';

export default function RootLoading() {
  return (
    <div className={styles.container} role="status" aria-label="页面加载中">
      <div className={styles.content}>
        <div className={styles.spinner} aria-hidden="true" />
        <p className={styles.text} aria-hidden="true">加载中…</p>
      </div>
    </div>
  );
}
