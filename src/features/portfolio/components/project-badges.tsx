import {
  contentStatuses,
  organizations,
  projectCategories,
  projectStatuses,
  releaseStatuses,
  type Project,
} from '@/content/projects/model';

export function ProjectBadges({
  project,
  tall = false,
}: {
  project: Pick<
    Project,
    | 'category'
    | 'platform'
    | 'release'
    | 'status'
    | 'contentStatus'
    | 'organization'
  >;
  tall?: boolean;
}) {
  const badge = `inline-flex items-center gap-1.5 rounded-sm border border-rule bg-surface/95 px-2 text-xs leading-tight font-medium text-ink ${tall ? 'py-1.5' : 'py-1'}`;
  const { category, platform, release, status, contentStatus, organization } =
    project;
  const statusLabel =
    status === 'archived' || !release
      ? status && projectStatuses[status]
      : releaseStatuses[release];
  const available =
    status !== 'archived' &&
    (release === 'production' ||
      release === 'maintained' ||
      release === 'released' ||
      release === 'demo');
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className={badge}>{projectCategories[category]}</span>
      {platform && <span className={badge}>{platform}</span>}
      <span className={badge}>{organizations[organization]}</span>
      {statusLabel && (
        <span className={badge}>
          <span
            aria-hidden="true"
            className={`size-1.5 shrink-0 rounded-full ${available ? 'bg-accent' : 'bg-muted/55'}`}
          />
          {statusLabel}
        </span>
      )}
      {contentStatus !== 'verified' && (
        <span className={badge}>{contentStatuses[contentStatus]}</span>
      )}
    </div>
  );
}
