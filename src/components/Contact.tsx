import { useState } from 'react'

interface FormData {
  name: string
  email: string
  message: string
}

function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`감사합니다, ${formData.name}님! 메시지를 확인하겠습니다.`)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">
          프로젝트에 관심이 있으시다면 연락 주세요!
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              이름
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="홍길동"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              이메일
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message" className="form-label">
              메시지
            </label>
            <textarea
              id="message"
              name="message"
              className="form-input form-textarea"
              placeholder="문의 내용을 입력해주세요"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="form-submit">
            메시지 보내기
          </button>
        </form>
      </div>

      <style>{`
        .contact {
          background: #f8f9fa;
        }
        .contact-form {
          max-width: 600px;
          margin: 0 auto;
        }
        .form-group {
          margin-bottom: 20px;
        }
        .form-label {
          display: block;
          font-size: 0.95rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 6px;
        }
        .form-input {
          width: 100%;
          padding: 12px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 1rem;
          color: #111827;
          background: #ffffff;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: inherit;
        }
        .form-input:focus {
          outline: none;
          border-color: #0046C8;
          box-shadow: 0 0 0 3px rgba(0, 70, 200, 0.1);
        }
        .form-input::placeholder {
          color: #9ca3af;
        }
        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }
        .form-submit {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          color: #ffffff;
          background: #0046C8;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }
        .form-submit:hover {
          background: #003ba8;
          transform: translateY(-1px);
        }
        .form-submit:active {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .contact-form {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  )
}

export default Contact
