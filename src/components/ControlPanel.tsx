import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ControlPanelProps {
  frequency: number;
  setFrequency: (value: number) => void;
  amplitude: number;
  setAmplitude: (value: number) => void;
  showElectric: boolean;
  setShowElectric: (value: boolean) => void;
  showMagnetic: boolean;
  setShowMagnetic: (value: boolean) => void;
  waveType: 'plane' | 'point' | 'dipole';
  setWaveType: (value: 'plane' | 'point' | 'dipole') => void;
}

export const ControlPanel = ({
  frequency,
  setFrequency,
  amplitude,
  setAmplitude,
  showElectric,
  setShowElectric,
  showMagnetic,
  setShowMagnetic,
  waveType,
  setWaveType,
}: ControlPanelProps) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">⚡</span>
          Simulador de Ecuaciones de Maxwell
        </CardTitle>
        <CardDescription>
          Visualiza la propagación de ondas electromagnéticas en tiempo real
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
  <Tabs value={waveType} onValueChange={(v: string) => setWaveType(v as any)}>
            <TabsList className="grid w-full grid-cols-3 gap-2">
            <TabsTrigger className="cursor-pointer" value="plane">Onda plana</TabsTrigger>
            <TabsTrigger className="cursor-pointer" value="point">Fuente puntual</TabsTrigger>
            <TabsTrigger className="cursor-pointer" value="dipole">Dipolo</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="frequency" className="text-sm font-medium">
                Frecuencia
              </Label>
              <span className="text-sm font-mono text-muted-foreground">
                {frequency.toFixed(2)} Hz
              </span>
            </div>
            <Slider
              id="frequency"
              min={0.1}
              max={5}
              step={0.1}
              value={[frequency]}
                onValueChange={(v: number[]) => setFrequency(v[0])}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="amplitude" className="text-sm font-medium">
                Amplitud
              </Label>
              <span className="text-sm font-mono text-muted-foreground">
                {amplitude.toFixed(2)}
              </span>
            </div>
            <Slider
              id="amplitude"
              min={0.1}
              max={2}
              step={0.1}
              value={[amplitude]}
              onValueChange={(v: number[]) => setAmplitude(v[0])}
              className="w-full"
            />
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-electric shadow-glow-electric" />
              <Label htmlFor="electric" className="cursor-pointer">
                Campo eléctrico (E)
              </Label>
            </div>
            <Switch
              id="electric"
              checked={showElectric}
              onCheckedChange={setShowElectric}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-magnetic shadow-glow-magnetic" />
              <Label htmlFor="magnetic" className="cursor-pointer">
                Campo magnético (B)
              </Label>
            </div>
            <Switch
              id="magnetic"
              checked={showMagnetic}
              onCheckedChange={setShowMagnetic}
            />
          </div>
        </div>

        <div className="pt-4 space-y-2">
            <Button
            variant="outline"
            className="w-full bg-card/90 text-foreground hover:bg-card"
            onClick={() => {
              setFrequency(1);
              setAmplitude(1);
              setShowElectric(true);
              setShowMagnetic(true);
            }}
          >
            Restablecer parámetros
          </Button>
        </div>

        <div className="pt-4 border-t space-y-2 text-xs text-muted-foreground">
          <p className="font-semibold text-foreground">Ecuaciones de Maxwell:</p>
          <div className="font-mono space-y-1 pl-2">
            <p>∇·E = ρ/ε₀ (Ley de Gauss)</p>
            <p>∇·B = 0 (No hay monopolos magnéticos)</p>
            <p>∇×E = -∂B/∂t (Ley de Faraday)</p>
            <p>∇×B = μ₀J + μ₀ε₀∂E/∂t (Ley de Ampère–Maxwell)</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
