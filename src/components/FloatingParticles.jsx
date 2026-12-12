import '../FloatingParticles.css';

/**
 * 爪印 / 爱心 / 蜂蜜罐 的漂浮粒子。
 * 纯装饰：pointer-events: none，层级压在手账卡片下面，不挡文字。
 */
const PARTICLES = [
  { symbol: '🐾', left: '5%', top: '78%', delay: '0s', duration: '13s', size: '1.05rem' },
  { symbol: '🍯', left: '16%', top: '30%', delay: '-3.5s', duration: '16s', size: '1.25rem' },
  { symbol: '❤️', left: '29%', top: '64%', delay: '-7s', duration: '12s', size: '0.85rem' },
  { symbol: '🐾', left: '43%', top: '20%', delay: '-2s', duration: '17s', size: '0.9rem' },
  { symbol: '🍯', left: '57%', top: '72%', delay: '-9s', duration: '15s', size: '1.05rem' },
  { symbol: '🐾', left: '68%', top: '36%', delay: '-5.5s', duration: '14s', size: '1.15rem' },
  { symbol: '❤️', left: '79%', top: '60%', delay: '-1.2s', duration: '13.5s', size: '0.8rem' },
  { symbol: '🐾', left: '90%', top: '26%', delay: '-6.5s', duration: '18s', size: '1rem' },
  { symbol: '🍯', left: '36%', top: '88%', delay: '-11s', duration: '16.5s', size: '0.95rem' },
];

const FloatingParticles = ({ variant = 'light' }) => (
  <div className={`floating-particles floating-particles--${variant}`} aria-hidden="true">
    {PARTICLES.map((particle, index) => (
      <span
        key={`${particle.symbol}-${index}`}
        className="floating-particles__item"
        style={{
          left: particle.left,
          top: particle.top,
          animationDelay: particle.delay,
          animationDuration: particle.duration,
          fontSize: particle.size,
        }}
      >
        {particle.symbol}
      </span>
    ))}
  </div>
);

export default FloatingParticles;
