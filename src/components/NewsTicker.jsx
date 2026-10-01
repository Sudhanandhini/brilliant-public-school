import { useState } from 'react';
import { news } from '../data/siteData';
import Icon from './Icon';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Vertically scrolling "live" news board. Pauses on hover/focus or via the button. */
export default function NewsTicker() {
  const [paused, setPaused] = useState(false);
  const loop = [...news, ...news]; // duplicated for a seamless loop

  return (
    <aside className="news-panel" aria-labelledby="news-title">
      <div className="news-head">
        <span className="news-live"><span className="live-dot" aria-hidden="true" />Live</span>
        <h3 id="news-title">News &amp; Announcements</h3>
        <button type="button" className="news-toggle" onClick={() => setPaused((p) => !p)}
          aria-pressed={paused} aria-label={paused ? 'Resume news scrolling' : 'Pause news scrolling'}>
          <Icon name={paused ? 'play' : 'pause'} size={14} />
        </button>
      </div>

      <div className="news-viewport">
        <ul className={`news-track${paused ? ' paused' : ''}`} style={{ '--dur': `${news.length * 5}s` }}>
          {loop.map((n, k) => {
            const [, m, d] = n.date.split('-');
            const copy = k >= news.length;
            return (
              <li key={k} aria-hidden={copy || undefined}>
                <a className="news-item" href={n.link} tabIndex={copy ? -1 : undefined}>
                  <span className="news-date"><b>{d}</b>{MONTHS[Number(m) - 1]}</span>
                  <span>
                    <span className="news-cat">{n.category}</span>
                    <span className="news-title">{n.title}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <a href="#contact" className="news-foot">Contact the office for circulars <Icon name="arrowRight" size={16} /></a>
    </aside>
  );
}
