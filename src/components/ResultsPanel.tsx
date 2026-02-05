import { WeddingCostResult } from '../logic/weddingCostCalculations';
interface ResultsPanelProps { result: WeddingCostResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Total Wedding Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">Total estimated wedding cost range</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.venueCostLow)} – {fmt(result.venueCostHigh)}</div><div className="stat-label">Venue Cost</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.perGuestCostLow)}</div><div className="stat-label">Per Guest (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.perGuestCostHigh)}</div><div className="stat-label">Per Guest (High)</div></div>
            </div>
        </div>
    );
}
