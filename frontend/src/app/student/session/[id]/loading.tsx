import styles from '../../../loading.module.css';

export default function SessionLoading() {
  return (
    <div className={styles.container} role="status" aria-label="正在连接学习会话">
      <div className={styles.content}>
        <div className={styles.spinner} aria-hidden="true" />
        <p className={styles.text} aria-hidden="true">正在连接学习会话…</p>
      </div>
    </div>
  );
}
