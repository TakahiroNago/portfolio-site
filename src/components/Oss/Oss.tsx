import type { Badge, OssRepository, OssSummaryLabels } from '../../types.ts'
import styles from './Oss.module.css'

type Props = {
  repositories: OssRepository[]
  summaryLabels: OssSummaryLabels
  externalLabel: string
}

const TONES: Badge['tone'][] = ['done', 'progress', 'neutral']

export function Oss({ repositories, summaryLabels, externalLabel }: Props) {
  const items = repositories.flatMap((repo) => repo.items)
  const counts = TONES.map((tone) => ({
    tone,
    count: items.filter((item) => item.badge.tone === tone).length,
  })).filter(({ count }) => count > 0)

  return (
    <div className={styles.wrap}>
      <dl className={styles.counts}>
        {counts.map(({ tone, count }) => (
          <div key={tone} className={styles.count}>
            <dt className={`badge badge-${tone}`}>{summaryLabels[tone]}</dt>
            <dd className={styles.countValue}>
              {count}
              <span className={styles.countUnit}>{summaryLabels.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
      <ul className={styles.list}>
        {repositories.map((repo) => (
          <li key={repo.repository} className={styles.group}>
            <h3 className={styles.repoName}>{repo.repository}</h3>
            <ul className={styles.items}>
              {repo.items.map((item) => (
                <li key={item.href}>
                  <a className={styles.row} href={item.href} target="_blank" rel="noopener noreferrer">
                    <span className={styles.ref}>{item.ref}</span>
                    <span className={styles.summary}>{item.summary}</span>
                    <span className={`badge badge-${item.badge.tone} ${styles.badge}`}>{item.badge.label}</span>
                    <span className="visually-hidden">（{externalLabel}）</span>
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
