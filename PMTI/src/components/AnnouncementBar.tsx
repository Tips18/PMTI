import { Link } from 'react-router-dom';

// Renders the lightweight announcement strip used on information-first pages.
export function AnnouncementBar(): JSX.Element {
  return (
    <div className="announcement-bar">
      <p>娱乐向结果，不代表职业能力评估，只展示你在项目现场最常见的工作姿态。</p>
      <Link className="announcement-bar__link" to="/types">
        查看公开人格
      </Link>
    </div>
  );
}