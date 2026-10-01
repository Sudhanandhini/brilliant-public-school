/** Progress-bar style slide indicators. */
export default function SlideBars({ count, index, onSelect, ms, label = 'slide', className = '' }) {
  return (
    <div className={`slide-bars ${className}`} style={{ '--slide-ms': `${ms}ms` }}>
      {Array.from({ length: count }, (_, k) => (
        <button key={k} type="button" className={`slide-bar${k === index ? ' active' : ''}`}
          onClick={() => onSelect(k)} aria-label={`Show ${label} ${k + 1} of ${count}`} aria-current={k === index} />
      ))}
    </div>
  );
}
