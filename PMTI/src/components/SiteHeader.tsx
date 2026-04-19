import { Link, NavLink } from 'react-router-dom';

// Renders the shared site header with restrained navigation across PMTI pages.
export function SiteHeader(): JSX.Element {
  return (
    <header className="site-header">
      <Link className="site-header__brand" to="/">
        <span className="site-header__brand-mark">PMTI</span>
        <span className="site-header__brand-copy">Product Manager Type Indicator</span>
      </Link>
      <nav aria-label="主导航" className="site-header__nav">
        <NavLink className={({ isActive }) => buildNavClassName(isActive)} to="/">
          首页
        </NavLink>
        <NavLink className={({ isActive }) => buildNavClassName(isActive)} to="/quiz">
          开始答题
        </NavLink>
        <NavLink className={({ isActive }) => buildNavClassName(isActive)} to="/types">
          类型总览
        </NavLink>
        <Link className="site-header__link" to="/#about">
          关于 PMTI
        </Link>
        <Link className="site-header__link" to="/#faq">
          FAQ
        </Link>
      </nav>
    </header>
  );
}

// Builds the header link class list for active and inactive nav items.
function buildNavClassName(isActive: boolean): string {
  return isActive ? 'site-header__link site-header__link--active' : 'site-header__link';
}