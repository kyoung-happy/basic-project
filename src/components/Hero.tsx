function Hero() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">안녕하세요, 저는</p>
        <h1 className="hero-name">홍길동</h1>
        <h2 className="hero-title">프론트엔드 개발자</h2>
        <p className="hero-description">
          사용자 경험을 중시하는 웹 개발자입니다.
          <br />
          깔끔한 코드와 아름다운 인터페이스를 만듭니다.
        </p>
        <div className="cta-buttons">
          <button
            className="btn btn-primary"
            onClick={() => scrollToSection('projects')}
          >
            프로젝트 보기
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => scrollToSection('contact')}
          >
            연락하기
          </button>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #1a1a2e 0%, #0046C8 100%);
          padding: 80px 24px 60px;
          text-align: center;
        }
        .hero-content {
          max-width: 700px;
        }
        .hero-greeting {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 8px;
          animation: fadeInUp 0.6s ease forwards;
          opacity: 0;
        }
        .hero-name {
          font-size: 3.5rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 8px;
          animation: fadeInUp 0.6s ease 0.15s forwards;
          opacity: 0;
        }
        .hero-title {
          font-size: 1.5rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 20px;
          animation: fadeInUp 0.6s ease 0.3s forwards;
          opacity: 0;
        }
        .hero-description {
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.75);
          line-height: 1.8;
          margin-bottom: 36px;
          animation: fadeInUp 0.6s ease 0.45s forwards;
          opacity: 0;
        }
        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          animation: fadeInUp 0.6s ease 0.6s forwards;
          opacity: 0;
        }
        .btn {
          padding: 14px 32px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn:hover {
          transform: translateY(-2px);
        }
        .btn-primary {
          background: #ffffff;
          color: #0046C8;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }
        .btn-primary:hover {
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
        }
        .btn-secondary {
          background: transparent;
          color: #ffffff;
          border: 2px solid rgba(255, 255, 255, 0.6);
        }
        .btn-secondary:hover {
          border-color: #ffffff;
          background: rgba(255, 255, 255, 0.1);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .hero-name {
            font-size: 2.5rem;
          }
          .hero-title {
            font-size: 1.2rem;
          }
          .hero-description {
            font-size: 1rem;
          }
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
          .btn {
            width: 100%;
            max-width: 280px;
          }
        }
      `}</style>
    </section>
  )
}

export default Hero
