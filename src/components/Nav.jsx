export default function Nav() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a href="#hero" className="site-nav__logo">
        TN<em>.</em>
      </a>

      <div className="site-nav__links">
        <a href="#about">Về tôi</a>
        <a href="#experience">Kinh nghiệm</a>
        <a href="#projects">Dự án</a>
        <a href="#skills">Kỹ năng</a>
        <a href="#contact">Liên hệ</a>
      </div>
    </nav>
  );
}
