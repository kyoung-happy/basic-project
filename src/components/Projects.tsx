interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  githubUrl: string
  demoUrl: string
}

const projectData: Project[] = [
  {
    id: 1,
    title: 'Todo 앱',
    description:
      'React와 localStorage를 활용한 할 일 관리 앱입니다. CRUD 기능과 필터링, 드래그 앤 드롭 정렬을 지원합니다.',
    tags: ['React', 'TypeScript', 'CSS'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
  {
    id: 2,
    title: '날씨 대시보드',
    description:
      '오픈 API를 활용한 실시간 날씨 정보 대시보드입니다. 지역 검색과 5일 예보 기능을 제공합니다.',
    tags: ['React', 'API', 'Chart.js'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
  {
    id: 3,
    title: '블로그 플랫폼',
    description:
      'Markdown 기반의 개인 블로그 플랫폼입니다. 글 작성, 카테고리 분류, 검색 기능을 포함합니다.',
    tags: ['React', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
  {
    id: 4,
    title: '채팅 앱',
    description:
      'WebSocket 기반의 실시간 채팅 앱입니다. 1:1 채팅과 그룹 채팅, 이미지 전송을 지원합니다.',
    tags: ['React', 'Socket.io', 'Express'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
]

function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">제가 만든 프로젝트들을 소개합니다</p>

        <div className="projects-grid">
          {projectData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <span className="project-image-label">{project.title}</span>
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link--demo"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .projects {
          background: #ffffff;
        }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }
        .project-card {
          border-radius: 12px;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid #e5e7eb;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .project-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1);
        }
        .project-image {
          height: 200px;
          background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .project-image-label {
          font-size: 1.25rem;
          font-weight: 600;
          color: #4338ca;
        }
        .project-body {
          padding: 24px;
        }
        .project-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: #111827;
          margin-bottom: 8px;
        }
        .project-desc {
          font-size: 0.95rem;
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 16px;
        }
        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }
        .tag {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
          background: #eff6ff;
          color: #0046C8;
        }
        .project-links {
          display: flex;
          gap: 12px;
        }
        .project-link {
          padding: 8px 20px;
          border-radius: 6px;
          font-size: 0.9rem;
          font-weight: 600;
          border: 1px solid #d1d5db;
          color: #374151;
          transition: all 0.2s;
        }
        .project-link:hover {
          border-color: #0046C8;
          color: #0046C8;
        }
        .project-link--demo {
          background: #0046C8;
          color: #ffffff;
          border-color: #0046C8;
        }
        .project-link--demo:hover {
          background: #003ba8;
          border-color: #003ba8;
          color: #ffffff;
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          .project-image {
            height: 160px;
          }
        }
      `}</style>
    </section>
  )
}

export default Projects
