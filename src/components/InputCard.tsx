import { WeddingCostInput } from '../logic/weddingCostCalculations';

interface InputCardProps { inputs: WeddingCostInput; setInputs: React.Dispatch<React.SetStateAction<WeddingCostInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Guest Count</label>
                    <select value={inputs.guestCount} onChange={e => setInputs(prev => ({ ...prev, guestCount: e.target.value }))}>
                        <option value="50">50 Guests</option>
                        <option value="100">100 Guests</option>
                        <option value="150">150 Guests</option>
                        <option value="200">200 Guests</option>
                        <option value="300">300 Guests</option>
                    </select>
                </div>
                <div className="input-group"><label>Location Tier</label>
                    <select value={inputs.locationTier} onChange={e => setInputs(prev => ({ ...prev, locationTier: e.target.value }))}>
                        <option value="rural">Rural</option>
                        <option value="suburban">Suburban</option>
                        <option value="urban">Urban</option>
                        <option value="major-metro">Major Metro</option>
                        <option value="destination">Destination</option>
                    </select>
                </div>
                <div className="input-group"><label>Venue Type</label>
                    <select value={inputs.venueType} onChange={e => setInputs(prev => ({ ...prev, venueType: e.target.value }))}>
                        <option value="backyard">Backyard / DIY</option>
                        <option value="community">Community Center</option>
                        <option value="banquet-hall">Banquet Hall</option>
                        <option value="hotel">Hotel Ballroom</option>
                        <option value="destination">Destination Venue</option>
                    </select>
                </div>
                <div className="input-group"><label>Catering Level</label>
                    <select value={inputs.cateringLevel} onChange={e => setInputs(prev => ({ ...prev, cateringLevel: e.target.value }))}>
                        <option value="budget">Budget</option>
                        <option value="standard">Standard</option>
                        <option value="premium">Premium</option>
                        <option value="luxury">Luxury</option>
                    </select>
                </div>
                <div className="input-group"><label>Photography & Extras</label>
                    <select value={inputs.photographyExtras} onChange={e => setInputs(prev => ({ ...prev, photographyExtras: e.target.value }))}>
                        <option value="none">None</option>
                        <option value="photo-only">Photography Only</option>
                        <option value="photo-video">Photo + Video</option>
                        <option value="full-package">Full Package (Photo + Video + Album)</option>
                        <option value="premium-package">Premium (Drone, 2nd Shooter, etc.)</option>
                    </select>
                </div>
                <div className="input-group"><label>Seasonality</label>
                    <select value={inputs.seasonalityFactor} onChange={e => setInputs(prev => ({ ...prev, seasonalityFactor: e.target.value }))}>
                        <option value="off-peak">Off-Peak (Jan–Mar)</option>
                        <option value="shoulder">Shoulder (Apr–May, Nov)</option>
                        <option value="peak">Peak (Jun–Oct)</option>
                        <option value="holiday">Holiday (Dec)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
