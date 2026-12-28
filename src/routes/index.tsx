import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ChartNoAxesColumnIncreasing, ChevronRight, FileText, Gift, Wallet, Zap } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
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
  const [panel, setPanel] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <main className="dashboard" data-testid={ready ? 'dashboard-ready' : 'dashboard'}>
    <h1 className="sr-only">Trading Dashboard</h1>
    <nav className="quick-nav" aria-label="Quick access">
      {[{ name: 'Market', icon: ChartNoAxesColumnIncreasing }, { name: 'Wallet', icon: Wallet }, { name: 'Orders', icon: FileText }, { name: 'Rewards', icon: Gift }].map(({ name, icon: Icon }) =>
        <button key={name} className="nav-tile" onClick={() => setPanel(name)}><span className="icon-orb"><Icon strokeWidth={2.4}/></span><span>{name}</span></button>
      )}
    </nav>

    <section className="market-card glow-card" aria-labelledby="market-heading">
      <header className="section-header"><h2 id="market-heading"><ChartNoAxesColumnIncreasing className="gold-icon"/>Market Overview</h2><button className="view-all" aria-label="View all markets" onClick={() => setPanel('Market')}>View All <ChevronRight/></button></header>
      <div className="market-list">{markets.map(market => <button key={market.symbol} className="market-row" aria-label={`View ${market.name}`} onClick={() => setPanel(market.symbol)}>
        <Coin type={market.type}/><span className="market-symbol">{market.symbol}</span><span className="market-price">{market.price}</span><span className={`change-pill ${market.negative ? 'negative' : ''}`}><span>{market.negative ? '▼' : '▲'}</span> {market.change}</span><Sparkline negative={market.negative} id={market.symbol}/>
      </button>)}</div>
    </section>

    <section className="reward-card glow-card" aria-labelledby="reward-heading">
      <div className="treasure-art"><img src={chest.url} alt="A blue and gold treasure chest overflowing with gold coins" fetchPriority="high"/></div>
      <div className="reward-copy"><h2 id="reward-heading">Exclusive <span>Rewards</span></h2><p>Get more benefits<br/>on every trade!</p></div>
      <button className="claim-button" onClick={() => setPanel('Exclusive Rewards')}>Claim Now <ChevronRight/></button>
      <span className="gold-ribbon" aria-hidden="true"/>
    </section>

    <section className="activity-card" aria-labelledby="activity-heading">
      <header className="section-header"><h2 id="activity-heading"><Zap className="gold-icon" fill="currentColor"/>Recent Activity</h2><button className="view-all activity-view" aria-label="View all recent activity" onClick={() => setPanel('Recent Activity')}>View All <ArrowRight/></button></header>
      <button className="activity-row" onClick={() => setPanel('Deposit Success')} aria-label="View deposit details"><span className="deposit-icon"><ArrowDown/></span><span className="activity-label">Deposit Success</span><span className="deposit-amount">+100.00 USDT</span><span className="activity-time">2 mins ago</span></button>
    </section>

    <Dialog open={panel !== null} onOpenChange={open => { if (!open) setPanel(null); }}>
      <DialogContent className="detail-dialog"><DialogHeader><DialogTitle>{panel}</DialogTitle><DialogDescription>Dashboard preview · Sample data</DialogDescription></DialogHeader>
        {panel === 'Market' ? <div className="dialog-market-list">{markets.map(m => <div className="dialog-market-row" key={m.symbol}><span><strong>{m.symbol}</strong><small>{m.name}</small></span><strong>{m.price}</strong><span className={m.negative ? 'text-destructive' : 'text-success'}>{m.change}</span></div>)}</div>
        : panel === 'Recent Activity' || panel === 'Deposit Success' ? <div className="deposit-details"><span className="deposit-icon"><ArrowDown/></span><h3>Deposit Success</h3><strong>+100.00 USDT</strong><p>Completed · 2 mins ago</p><small>This is sample activity, not a real transaction.</small></div>
        : panel === 'Rewards' || panel === 'Exclusive Rewards' ? <div className="reward-details"><Gift className="gold-icon"/><h3>Exclusive Rewards</h3><p>Get more benefits on every trade!</p><small>This is a design preview. Reward claiming is not connected yet.</small></div>
        : panel === 'Wallet' ? <div className="empty-details"><Wallet className="gold-icon"/><h3>Your wallet</h3><p>Wallet balances will appear here when a trading account is connected.</p></div>
        : panel === 'Orders' ? <div className="empty-details"><FileText className="gold-icon"/><h3>No orders yet</h3><p>Your trading orders will appear here when an account is connected.</p></div>
        : <div className="asset-details">{markets.filter(m => m.symbol === panel).map(m => <div key={m.symbol}><Coin type={m.type}/><h3>{m.name}</h3><strong>{m.price}</strong><p className={m.negative ? 'text-destructive' : 'text-success'}>{m.change}</p><small>Illustrative price · Not a live market feed</small></div>)}</div>}
      </DialogContent>
    </Dialog>
  </main>;
}
