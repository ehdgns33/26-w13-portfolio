import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const FILTERS = [
  { id: 'all', label: '전체' },
  { id: 'live', label: '배포 완료' },
  { id: 'foundation', label: '4~5주 · 기초 웹' },
  { id: 'interaction', label: '6~8주 · 인터랙션' },
  { id: 'app-security', label: '9~12주 · React·보안' },
]

const STAGES = [
  {
    id: 'foundation',
    range: '4~5주차',
    title: '웹의 뼈대와 스타일 익히기',
    description:
      'HTML·CSS·JavaScript를 역할별로 분리하고, Gemini와 Copilot 인라인·Plan 모드를 거치며 첫 배포를 경험했습니다.',
    match: (week) => week <= 5,
  },
  {
    id: 'interaction',
    range: '6~8주차',
    title: 'PRD 기반 설계와 상태 관리',
    description:
      '요구사항 문서(PRD)를 먼저 작성한 뒤 드래그 퍼즐·지뢰찾기·투두리스트의 복잡한 사용자 인터랙션을 구현했습니다.',
    match: (week) => week >= 6 && week <= 8,
  },
  {
    id: 'app-security',
    range: '9~12주차',
    title: 'React · 외부 API · 클라이언트 보안',
    description:
      'React와 Antigravity를 활용해 DB·기상 API를 연동하고, Web Crypto API와 k-익명성 등 사이버보안 원리를 웹으로 구현했습니다.',
    match: (week) => week >= 9,
  },
]

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true
  if (filterId === 'live') return Boolean(project.url)
  const stage = STAGES.find((s) => s.id === filterId)
  return stage ? stage.match(project.week) : true
}

function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)
  const dialogTitleId = useId()
  const galleryHeadingId = useId()
  const journeyHeadingId = useId()

  const stats = useMemo(() => {
    const liveCount = projects.filter((p) => Boolean(p.url)).length
    const weeks = projects.map((p) => p.week)
    const minWeek = weeks.length ? Math.min(...weeks) : 0
    const maxWeek = weeks.length ? Math.max(...weeks) : 0
    const toolCount = new Set(projects.flatMap((p) => p.tools || [])).size
    return {
      total: projects.length,
      live: liveCount,
      preparing: projects.length - liveCount,
      weekSpan: weeks.length ? `${minWeek}~${maxWeek}주차` : '-',
      toolCount,
    }
  }, [])

  const filteredProjects = useMemo(
    () => projects.filter((p) => matchesFilter(p, activeFilter)),
    [activeFilter],
  )

  const firstImageRepo = useMemo(
    () => filteredProjects.find((p) => Boolean(p.image))?.repo ?? null,
    [filteredProjects],
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  // Fallback for browsers without native <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    let pressedOutside = false
    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect()
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      )
    }

    const handlePointerDown = (e) => {
      pressedOutside = isOutside(e)
    }

    const handlePointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link">
        본문으로 바로가기
      </a>

      <header className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">한국폴리텍대학 강서캠퍼스 · 사이버보안과 1학년</p>
            <h1>{profile.name || '이름을 입력하세요'}</h1>
            <p className="hero-intro">
              {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
            </p>
            <div className="hero-actions">
              <a href={`#${galleryHeadingId}`} className="btn btn-primary">
                결과물 보기
              </a>
              {profile.github && (
                <a
                  href={profile.github}
                  className="btn btn-secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub 프로필
                  <span className="visually-hidden"> (새 창에서 열기)</span>
                </a>
              )}
            </div>
          </div>

          <dl className="hero-stats" aria-label="포트폴리오 요약 지표">
            <div className="stat-item">
              <dt>전체 결과물</dt>
              <dd>{stats.total}개</dd>
            </div>
            <div className="stat-item">
              <dt>배포 완료</dt>
              <dd>{stats.live}개</dd>
            </div>
            <div className="stat-item">
              <dt>제작 기간</dt>
              <dd>{stats.weekSpan}</dd>
            </div>
            <div className="stat-item">
              <dt>활용 기술·도구</dt>
              <dd>{stats.toolCount}종</dd>
            </div>
          </dl>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="container main-shell">
        <section className="gallery-section" aria-labelledby={galleryHeadingId}>
          <div className="section-head">
            <div>
              <h2 id={galleryHeadingId}>결과물 아카이브 ({projects.length}개)</h2>
              <p className="section-desc">
                4주차 첫 계산기부터 12주차 보안 도구까지, 직접 구현하고 확인한 기록입니다.
              </p>
            </div>

            <div className="filter-bar" role="group" aria-label="주차 및 상태별 필터">
              {FILTERS.map((filter) => {
                const isPressed = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={isPressed}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    {filter.label}
                  </button>
                )
              })}
            </div>
          </div>

          <p className="filter-status" aria-live="polite">
            현재 표시 중인 결과물: <strong>{filteredProjects.length}개</strong>
            {stats.preparing > 0 && activeFilter === 'all'
              ? ` (배포 완료 ${stats.live}개 · 준비 중 ${stats.preparing}개)`
              : ''}
          </p>

          <ul className="project-grid">
            {filteredProjects.map((project) => {
              const isLive = Boolean(project.url)
              const hasCode = Boolean(project.code)
              const isLcp = project.repo === firstImageRepo
              const cardTitleId = `project-title-${project.repo}`

              return (
                <li key={project.repo} className="card-slot">
                  <article className="project-card" aria-labelledby={cardTitleId}>
                    {project.image ? (
                      <img
                        className="card-media"
                        src={`./screenshots/${project.image}`}
                        alt={`${project.title} 실행 화면 스크린샷`}
                        width={1280}
                        height={800}
                        loading={isLcp ? 'eager' : 'lazy'}
                        fetchPriority={isLcp ? 'high' : undefined}
                        decoding="async"
                      />
                    ) : (
                      <div className="media-placeholder" aria-hidden="true">
                        <span className="placeholder-week">W{String(project.week).padStart(2, '0')}</span>
                        <span className="placeholder-repo">{project.repo}</span>
                        <span className="placeholder-badge">
                          {hasCode ? '로컬 구현 · 배포 준비 중' : '실습 예정 · 준비 중'}
                        </span>
                      </div>
                    )}

                    <header className="card-header">
                      <div className="card-meta">
                        <span className="week-badge">{project.week}주차</span>
                        <span
                          className={`status-badge ${isLive ? 'status-live' : 'status-pending'}`}
                        >
                          <span aria-hidden="true">{isLive ? '●' : '○'}</span>
                          {isLive ? '배포 완료' : '준비 중'}
                        </span>
                      </div>
                      <h3 id={cardTitleId} className="card-title">
                        {project.title}
                      </h3>
                    </header>

                    <div className="card-content">
                      <p className="card-summary">
                        {project.summary || '한 줄 설명이 아직 입력되지 않았습니다.'}
                      </p>
                      <p className="card-learned">
                        <span className="learned-tag">배운 점</span>
                        <span>{project.learned || '회고 내용을 정리 중입니다.'}</span>
                      </p>
                      {project.tools?.length > 0 && (
                        <ul className="tool-list" aria-label={`${project.title} 사용 도구`}>
                          {project.tools.map((tool) => (
                            <li key={tool} className="tool-chip">
                              {tool}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <footer className="card-footer">
                      {isLive ? (
                        <a
                          className="btn btn-primary"
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          배포 사이트
                          <span className="visually-hidden"> ({project.title} 새 창 열기)</span>
                        </a>
                      ) : (
                        <span className="btn-muted">배포 준비 중</span>
                      )}

                      {hasCode ? (
                        <a
                          className="btn btn-secondary"
                          href={project.code}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub
                          <span className="visually-hidden"> ({project.title} 저장소 새 창 열기)</span>
                        </a>
                      ) : (
                        <span className="btn-muted">저장소 준비 중</span>
                      )}

                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => setSelectedProject(project)}
                      >
                        자세히
                        <span className="visually-hidden"> ({project.title} 상세 회고 보기)</span>
                      </button>
                    </footer>
                  </article>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="journey-section" aria-labelledby={journeyHeadingId}>
          <div className="section-head">
            <div>
              <h2 id={journeyHeadingId}>한 학기 성장 타임라인</h2>
              <p className="section-desc">
                AI와 협업하는 방식이 프롬프트 복사에서 설계·검증 중심 워크플로우로 확장된 과정입니다.
              </p>
            </div>
          </div>

          <ol className="stage-list">
            {STAGES.map((stage) => {
              const stageProjects = projects.filter((p) => stage.match(p.week))
              const stageLive = stageProjects.filter((p) => Boolean(p.url)).length
              return (
                <li key={stage.id} className="stage-card">
                  <div className="stage-top">
                    <span className="week-badge">{stage.range}</span>
                    <span className="stage-count">
                      {stageProjects.length}개 중 {stageLive}개 배포
                    </span>
                  </div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </li>
              )
            })}
          </ol>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            <strong>{profile.name || '포트폴리오'}</strong> · 2026 웹콘텐츠 제작 13주차 포트폴리오
          </p>
          <p className="footer-note">
            <code>src/data/projects.js</code> 기반으로 렌더링 · Plain CSS &amp; Modern Web Guidance
          </p>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="detail-dialog"
        aria-labelledby={dialogTitleId}
        closedby="any"
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject && (
          <div className="dialog-shell">
            <header className="dialog-header">
              <div className="dialog-title-group">
                <span className="week-badge">{selectedProject.week}주차</span>
                <h1 id={dialogTitleId}>{selectedProject.title}</h1>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  className="dialog-close"
                  aria-label="상세 창 닫기"
                >
                  ✕
                </button>
              </form>
            </header>

            <div className="dialog-body">
              {selectedProject.image && (
                <img
                  src={`./screenshots/${selectedProject.image}`}
                  alt={`${selectedProject.title} 실행 화면 스크린샷`}
                  width={1280}
                  height={800}
                  fetchPriority="low"
                  className="dialog-image"
                />
              )}

              <dl className="dialog-meta">
                <div>
                  <dt>저장소 이름</dt>
                  <dd>
                    <code>{selectedProject.repo}</code>
                  </dd>
                </div>
                <div>
                  <dt>배포 상태</dt>
                  <dd>{selectedProject.url ? '● 배포 완료' : '○ 준비 중'}</dd>
                </div>
              </dl>

              <section className="dialog-block">
                <h2>한 줄 설명</h2>
                <p>{selectedProject.summary}</p>
              </section>

              <section className="dialog-block">
                <h2>이 결과물로 배운 점</h2>
                <p>{selectedProject.learned}</p>
              </section>

              {selectedProject.tools?.length > 0 && (
                <section className="dialog-block">
                  <h2>사용 기술 및 AI 도구</h2>
                  <ul className="tool-list">
                    {selectedProject.tools.map((tool) => (
                      <li key={tool} className="tool-chip">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <footer className="dialog-footer">
              <div className="dialog-links">
                {selectedProject.url ? (
                  <a
                    className="btn btn-primary"
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    배포 사이트 열기
                  </a>
                ) : (
                  <span className="btn-muted">배포 사이트 준비 중</span>
                )}
                {selectedProject.code ? (
                  <a
                    className="btn btn-secondary"
                    href={selectedProject.code}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub 저장소 열기
                  </a>
                ) : (
                  <span className="btn-muted">저장소 준비 중</span>
                )}
              </div>
              <form method="dialog">
                <button type="submit" className="btn btn-ghost">
                  닫기
                </button>
              </form>
            </footer>
          </div>
        )}
      </dialog>
    </>
  )
}

export default App
