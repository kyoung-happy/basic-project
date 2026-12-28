function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">저에 대해 소개합니다</p>

        <div className="about-content">
          <div className="about-image">
            <div className="about-image-placeholder">
              <span>GD</span>
            </div>
          </div>
          <div className="about-text">
            <h3 className="about-heading">안녕하세요!</h3>
            <p>
              저는 3년차 프론트엔드 개발자 홍길동입니다. 사용자 중심의 웹 애플리케이션을
              만드는 것을 좋아하며, 깔끔한 코드와 직관적인 UI를 추구합니다.
            </p>
            <p>
              React와 TypeScript를 주력으로 사용하고 있으며, 새로운 기술을 배우는 것에
              항상 열려 있습니다. 현재는 AI 기반 개발 도구를 활용한 생산성 향상에
              관심을 가지고 있습니다.
            </p>
            <p>
              팀과의 협업을 중시하고, 코드 리뷰를 통해 함께 성장하는 문화를 지향합니다.
              사이드 프로젝트를 통해 끊임없이 새로운 것을 시도하고 있습니다.
            </p>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">년 경력</span>
              </div>
              <div className="stat">
                <span className="stat-number">20+</span>
                <span className="stat-label">프로젝트</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">기술 스택</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about {
          background: #ffffff;
        }
        .about-content {
          display: flex;
          gap: 48px;
          align-items: center;
        }
        .about-image {
          flex-shrink: 0;
        }
        .about-image-placeholder {
          width: 240px;
          height: 240px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0046C8 0%, #3b82f6 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .about-image-placeholder span {
          font-size: 4rem;
          font-weight: 700;
          color: #ffffff;
        }
        .about-text {
          flex: 1;
        }
        .about-heading {
          font-size: 1.5rem;
          font-weight: 700;
          color: #111827;
          margin-bottom: 16px;
        }
        .about-text p {
          font-size: 1rem;
          color: #4b5563;
          line-height: 1.8;
          margin-bottom: 12px;
        }
        .about-stats {
          display: flex;
          gap: 32px;
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid #e5e7eb;
        }
        .stat {
          text-align: center;
        }
        .stat-number {
          display: block;
          font-size: 1.75rem;
          font-weight: 700;
          color: #0046C8;
        }
        .stat-label {
          font-size: 0.85rem;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .about-content {
            flex-direction: column;
            text-align: center;
          }
          .about-image-placeholder {
            width: 180px;
            height: 180px;
          }
          .about-image-placeholder span {
            font-size: 3rem;
          }
          .about-stats {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  )
}

export default About
