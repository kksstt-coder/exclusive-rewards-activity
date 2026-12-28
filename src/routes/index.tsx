import { createFileRoute } from '@tanstack/react-router';
import { ArrowDown, ArrowRight, Check, ChartNoAxesColumnIncreasing, ChevronRight, FileText, Gift, Wallet, Zap } from 'lucide-react';
import chest from '@/assets/reward-chest.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Market & Rewards | Trading Dashboard' },
    { name: 'description', content: 'Your market overview, exclusive rewards, and recent trading activity in one place.' },
    { property: 'og:title', content: 'Market & Rewards | Trading Dashboard' },
    { property: 'og:description', content: 'Explore markets, exclusive rewards, and recent activity.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Dashboard,
});

const markets = [
  { symbol: 'BTC', name: 'Bitcoin', price: '67,432.15', change: '+2.45%', type: 'bitcoin', negative: false },
  { symbol: 'ETH', name: 'Ethereum', price: '3,248.67', change: '+1.87%', type: 'ethereum', negative: false },
  { symbol: 'XAUUSD', name: 'Gold / US Dollar', price: '2,643.75', change: '-0.34%', type: 'gold', negative: true },
  { symbol: 'EURUSD', name: 'Euro / US Dollar', price: '1.08652', change: '+0.12%', type: 'dollar', negative: false },
];

function Coin({ type }: { type: string }) {
  return <span className={`coin ${type}`} aria-hidden="true">
    {type === 'bitcoin' && <span>₿</span>}
    {type === 'ethereum' && <svg viewBox="0 0 40 54"><path d="M20 1 3 28 20 37 37 28Z" fill="currentColor"/><path d="m3 31 17 22 17-22-17 10Z" fill="currentColor"/><path d="M20 1v36l17-9Z" className="eth-shade"/></svg>}
    {type === 'gold' && <span className="gold-bars"><i/><i/><i/></span>}
    {type === 'dollar' && <span className="flag-stars">✦ ✦ ✦<br/>✦ ✦ ✦<br/>✦ ✦ ✦</span>}
  </span>;
}

function Sparkline({ negative, id }: { negative: boolean; id: string }) {
  return <svg className={`sparkline ${negative ? 'falling' : ''}`} viewBox="0 0 150 60" role="img" aria-label={negative ? 'Downward price trend' : 'Upward price trend'}>
    <defs><linearGradient id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="currentColor" stopOpacity=".4"/><stop offset="100%" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs>
    <path d="M2 56 12 43 19 47 29 32 40 45 51 29 61 42 72 24 81 30 91 13 103 32 115 17 124 24 135 8 141 12 148 3 V60 H2Z" fill={`url(#fill-${id})`}/>
    <path d="m2 56 10-13 7 4 10-15 11 13 11-16 10 13 11-18 9 6 10-17 12 19 12-15 9 7 11-16 6 4 7-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}

function Dashboard() {
  return <main className="dashboard" data-testid="dashboard">
    <h1 className="sr-only">Trading Dashboard</h1>
    <nav className="quick-nav" aria-label="Quick access">
      {[{ name: 'Market', icon: ChartNoAxesColumnIncreasing }, { name: 'Wallet', icon: Wallet }, { name: 'Orders', icon: FileText }, { name: 'Rewards', icon: Gift }].map(({ name, icon: Icon }) =>
        <button type="button" key={name} className="nav-tile"><span className="icon-orb"><Icon strokeWidth={1.8}/></span><span>{name}</span></button>
      )}
    </nav>

    <section className="market-card panel-card" aria-labelledby="market-heading">
      <header className="section-header"><h2 id="market-heading"><ChartNoAxesColumnIncreasing className="gold-icon"/>Market Overview</h2><button type="button" className="view-all" aria-label="View all markets">View All <ChevronRight/></button></header>
      <div className="market-list">{markets.map(market => <button type="button" key={market.symbol} className="market-row" aria-label={`View ${market.name}`}>
        <Coin type={market.type}/><span className="market-symbol">{market.symbol}</span><span className="market-price">{market.price}</span><span className={`change-pill ${market.negative ? 'negative' : ''}`}><span>{market.negative ? '▼' : '▲'}</span> {market.change}</span><Sparkline negative={market.negative} id={market.symbol}/>
      </button>)}</div>
    </section>

    <section className="reward-card panel-card" aria-labelledby="reward-heading">
      <div className="treasure-art"><img src={chest.url} alt="A blue and gold treasure chest overflowing with gold coins" fetchPriority="high"/></div>
      <div className="reward-copy"><h2 id="reward-heading">Exclusive <span>Rewards</span></h2><p>Get more benefits<br/>on every trade!</p></div>
      <button type="button" className="claim-button">Claim Now <ChevronRight/></button>
      <span className="gold-ribbon" aria-hidden="true"/>
    </section>

    <section className="activity-card" aria-labelledby="activity-heading">
      <header className="section-header"><h2 id="activity-heading"><Zap className="gold-icon" fill="currentColor"/>Recent Activity</h2><button type="button" className="view-all activity-view" aria-label="View all recent activity">View All <ArrowRight/></button></header>
      <button type="button" className="activity-row" aria-label="View deposit details"><span className="deposit-icon"><ArrowDown/></span><span className="activity-info"><span className="activity-label">Deposit Success</span><span className="activity-time">2 mins ago</span></span><span className="activity-value"><span className="deposit-amount">+100.00 <span>USDT</span></span><Check className="activity-check" aria-hidden="true"/></span></button>
    </section>

  </main>;
}
