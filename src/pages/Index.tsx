import { useState } from 'react';
import { SimulationCanvas } from '@/components/SimulationCanvas';
import { ControlPanel } from '@/components/ControlPanel';
import { MaxwellExplanation } from '@/components/MaxwellExplanation';

const Index = () => {
  const [frequency, setFrequency] = useState(1);
  const [amplitude, setAmplitude] = useState(1);
  const [showElectric, setShowElectric] = useState(true);
  const [showMagnetic, setShowMagnetic] = useState(true);
  const [waveType, setWaveType] = useState<'plane' | 'point' | 'dipole'>('plane');

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ControlPanel
              frequency={frequency}
              setFrequency={setFrequency}
              amplitude={amplitude}
              setAmplitude={setAmplitude}
              showElectric={showElectric}
              setShowElectric={setShowElectric}
              showMagnetic={showMagnetic}
              setShowMagnetic={setShowMagnetic}
              waveType={waveType}
              setWaveType={setWaveType}
            />
          </div>
          <div className="lg:col-span-2 h-[700px]">
            <SimulationCanvas
              frequency={frequency}
              amplitude={amplitude}
              showElectric={showElectric}
              showMagnetic={showMagnetic}
              waveType={waveType}
            />
          </div>
        </div>
        
        {/* Sección educativa */}
        <div className="mt-8">
          <MaxwellExplanation />
        </div>
      </div>
    </div>
  );
};

export default Index;
