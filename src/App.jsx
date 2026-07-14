import Preloader from './components/galaxy/Preloader';
import BgStars from './components/galaxy/BgStars';
import HeroStars from './components/galaxy/HeroStars';
import SpiralGalaxy from './components/galaxy/SpiralGalaxy';
import CursorTrail from './components/galaxy/CursorTrail';
import ClickBurst from './components/galaxy/ClickBurst';
import Nav from './components/Nav';
import Section from './components/Section';
import BgSwitcher from './components/BgSwitcher';
import Reveal from './components/Reveal';

/* =====================================================================
   DATA TEST — thay toàn bộ nội dung dưới đây bằng thông tin thật của bạn
   ===================================================================== */

const EXPERIENCE = [
  {
    time: '06/2025 — 09/2025',
    role: 'Thực tập sinh Chứng từ Xuất nhập khẩu',
    org: 'Công ty TNHH Giao nhận Vận tải ABC Logistics',
    points: [
      'Soạn thảo và kiểm tra bộ chứng từ xuất nhập khẩu (Invoice, Packing List, B/L, C/O)',
      'Hỗ trợ khai báo hải quan điện tử trên hệ thống ECUS5/VNACCS',
      'Theo dõi tiến độ 40+ lô hàng FCL/LCL mỗi tháng, cập nhật khách hàng kịp thời',
    ],
  },
  {
    time: '01/2024 — 12/2024',
    role: 'Cộng tác viên Kinh doanh Quốc tế',
    org: 'Công ty Cổ phần XNK Nông sản DEF',
    points: [
      'Tìm kiếm và sàng lọc 100+ khách hàng tiềm năng qua Alibaba, LinkedIn',
      'Hỗ trợ soạn báo giá, đàm phán điều kiện Incoterms 2020 (FOB, CIF)',
      'Tham gia chuẩn bị hồ sơ tham dự 2 hội chợ thương mại quốc tế',
    ],
  },
  {
    time: '2023 — nay',
    role: 'Trưởng Ban Hậu cần',
    org: 'CLB Logistics Trẻ — Trường Đại học',
    points: [
      'Điều phối hậu cần cho 10+ sự kiện, workshop quy mô 100–500 người',
      'Quản lý ngân sách và làm việc với 15+ nhà cung cấp dịch vụ',
    ],
  },
];

const PROJECTS = [
  {
    tag: 'Nghiên cứu',
    title: 'Tối ưu chi phí giao hàng chặng cuối cho TMĐT',
    desc: 'Đề tài nghiên cứu khoa học sinh viên — phân tích mô hình last-mile delivery của 3 sàn TMĐT lớn, đề xuất mô hình điểm gom hàng giúp giảm 18% chi phí mô phỏng.',
  },
  {
    tag: 'Cuộc thi',
    title: 'Top 10 — Tài năng trẻ Logistics Việt Nam',
    desc: 'Xây dựng phương án tối ưu tuyến vận tải đa phương thức Bắc–Nam cho doanh nghiệp giả định, thuyết trình trước hội đồng doanh nghiệp.',
  },
  {
    tag: 'Kế hoạch kinh doanh',
    title: 'Xuất khẩu nông sản sang thị trường EU',
    desc: 'Bài tập lớn môn Kinh doanh Quốc tế — nghiên cứu thị trường, quy định EVFTA, xây dựng kế hoạch xuất khẩu xoài cát sang Hà Lan với đầy đủ phương án logistics & thanh toán.',
  },
];

const SKILL_GROUPS = [
  {
    name: 'Chuyên môn',
    items: [
      'Incoterms 2020',
      'Chứng từ XNK',
      'Khai báo hải quan (ECUS/VNACCS)',
      'Thanh toán quốc tế (L/C, T/T)',
      'Quản lý chuỗi cung ứng',
      'Mua hàng & đàm phán',
    ],
  },
  {
    name: 'Công cụ',
    items: ['Excel nâng cao', 'Power BI', 'SAP (cơ bản)', 'Canva', 'Google Workspace'],
  },
  {
    name: 'Kỹ năng mềm',
    items: ['Đàm phán', 'Thuyết trình', 'Làm việc nhóm', 'Quản lý thời gian', 'Giải quyết vấn đề'],
  },
];

const CERTS = [
  { name: 'TOEIC 850 — Listening & Reading', org: 'IIG Việt Nam', year: '2025' },
  { name: 'Chứng chỉ Nghiệp vụ Khai báo Hải quan', org: 'Trường Hải quan Việt Nam', year: '2025' },
  { name: 'MOS Excel Expert', org: 'Certiport', year: '2024' },
  { name: 'Học bổng Khuyến khích học tập (3 kỳ)', org: 'Trường Đại học', year: '2023–2025' },
];

export default function App() {
  return (
    <>
      <Preloader />

      {/* Galaxy layers */}
      <BgStars />
      <HeroStars />
      <CursorTrail />
      <ClickBurst />

      <Nav />
      <BgSwitcher />

      <main>
        {/* ============ HERO ============ */}
        <Section id="hero">
          <SpiralGalaxy />
          <div className="hero-content">
            <p className="hero-label">Portfolio — Logistics & International Business</p>
            <h1 className="hero-title">
              <span>Trần Ngọc</span>
              <em>Thanh Như</em>
            </h1>
            <p className="hero-tagline">
              Sinh viên Logistics & Kinh doanh Quốc tế — đam mê chuỗi cung ứng,
              xuất nhập khẩu và thương mại toàn cầu.
            </p>
            <div className="hero-hint">Cuộn xuống để khám phá ✦</div>
          </div>
        </Section>

        {/* ============ ABOUT ============ */}
        <Section id="about">
          <Reveal>
            <p className="section-label">01 — Giới thiệu</p>
            <h2 className="section-title">Về tôi</h2>
          </Reveal>

          <div className="about-grid">
            <Reveal delay={100}>
              <div className="about-bio">
                <p>
                  Tôi là sinh viên năm cuối ngành <strong>Logistics &amp; Quản lý
                  Chuỗi Cung ứng</strong>, định hướng chuyên sâu về xuất nhập khẩu
                  và kinh doanh quốc tế. Tôi tin rằng mỗi lô hàng đi qua biên giới
                  là một mắt xích kết nối các nền kinh tế — và tôi muốn trở thành
                  người vận hành những mắt xích đó thật trơn tru.
                </p>
                <p>
                  Mục tiêu của tôi là phát triển trong lĩnh vực giao nhận quốc tế
                  (freight forwarding) và mua hàng toàn cầu (global sourcing),
                  nơi tôi có thể kết hợp tư duy phân tích dữ liệu với kỹ năng
                  đàm phán đa văn hoá.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="info-card">
                <div className="info-row">
                  <span>Trường</span>
                  <strong>Trường Đại học Kinh tế (data test)</strong>
                </div>
                <div className="info-row">
                  <span>Chuyên ngành</span>
                  <strong>Logistics &amp; Quản lý Chuỗi Cung ứng</strong>
                </div>
                <div className="info-row">
                  <span>GPA</span>
                  <strong>3.55 / 4.0</strong>
                </div>
                <div className="info-row">
                  <span>Niên khoá</span>
                  <strong>2022 — 2026</strong>
                </div>
                <div className="info-row">
                  <span>Ngoại ngữ</span>
                  <strong>Tiếng Anh (TOEIC 850) · Tiếng Trung (HSK 3)</strong>
                </div>
                <div className="info-row">
                  <span>Địa điểm</span>
                  <strong>TP. Hồ Chí Minh, Việt Nam</strong>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        {/* ============ EXPERIENCE ============ */}
        <Section id="experience">
          <Reveal>
            <p className="section-label">02 — Kinh nghiệm</p>
            <h2 className="section-title">Hành trình đã qua</h2>
          </Reveal>

          <div className="timeline">
            {EXPERIENCE.map((job, i) => (
              <Reveal key={i} delay={i * 120}>
                <article className="timeline-item">
                  <p className="timeline-time">{job.time}</p>
                  <div className="timeline-body">
                    <h3>{job.role}</h3>
                    <p className="timeline-org">{job.org}</p>
                    <ul>
                      {job.points.map((pt, j) => (
                        <li key={j}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ============ PROJECTS ============ */}
        <Section id="projects">
          <Reveal>
            <p className="section-label">03 — Dự án & Hoạt động</p>
            <h2 className="section-title">Điều tôi đã làm</h2>
          </Reveal>

          <div className="project-grid">
            {PROJECTS.map((prj, i) => (
              <Reveal key={i} delay={i * 120}>
                <article className="project-card">
                  <span className="chip chip-gold">{prj.tag}</span>
                  <h3>{prj.title}</h3>
                  <p>{prj.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* ============ SKILLS & CERTS ============ */}
        <Section id="skills">
          <Reveal>
            <p className="section-label">04 — Kỹ năng & Chứng chỉ</p>
            <h2 className="section-title">Hành trang</h2>
          </Reveal>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="skill-group">
                  <h3>{group.name}</h3>
                  <div className="chip-list">
                    {group.items.map((item, j) => (
                      <span key={j} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="cert-list">
              {CERTS.map((cert, i) => (
                <div key={i} className="cert-row">
                  <div>
                    <strong>{cert.name}</strong>
                    <span className="cert-org">{cert.org}</span>
                  </div>
                  <span className="cert-year">{cert.year}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </Section>

        {/* ============ CONTACT ============ */}
        <Section id="contact">
          <Reveal>
            <p className="section-label">05 — Liên hệ</p>
            <h2 className="section-title">Cùng kết nối</h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="contact-lead">
              Tôi đang tìm kiếm cơ hội thực tập / việc làm trong lĩnh vực
              logistics, xuất nhập khẩu và kinh doanh quốc tế. Hãy liên hệ với
              tôi qua:
            </p>

            <a className="contact-email" href="mailto:thanhnhu.tran@example.com">
              thanhnhu.tran@example.com
            </a>

            <div className="contact-links">
              <a href="tel:+84900000000">+84 900 000 000</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="site-footer">
        <span>Trần Ngọc Thanh Như — Portfolio</span>
        <span>© 2026 · Made with ✦ among the stars</span>
      </footer>
    </>
  );
}
