import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const MaxwellExplanation = () => {
  return (
    <Card className="w-full bg-slate-900/50 backdrop-blur-sm border-slate-800">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <span className="text-2xl">📚</span>
          ¿Cómo se relacionan las ecuaciones de Maxwell?
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 text-sm">
        {/* Introducción */}
        <div className="space-y-2">
          <p className="text-slate-300 leading-relaxed">
            Las cuatro ecuaciones de Maxwell describen completamente cómo los campos eléctricos y 
            magnéticos interactúan entre sí para crear ondas electromagnéticas que se propagan por el espacio.
          </p>
        </div>

        {/* Ecuación 1: Ley de Gauss */}
        <div className="space-y-2 p-4 rounded-lg bg-gradient-to-r from-cyan-900/20 to-transparent border-l-2 border-cyan-500">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚡</span>
            <div className="flex-1">
              <h3 className="font-semibold text-cyan-400 mb-1">1. Ley de Gauss para la Electricidad</h3>
              <code className="text-xs bg-slate-950/50 px-2 py-1 rounded">∇·E = ρ/ε₀</code>
              <p className="text-slate-400 mt-2 text-xs leading-relaxed">
                <strong>Significado:</strong> Las cargas eléctricas crean campos eléctricos. 
                El campo eléctrico "diverge" desde las cargas positivas y "converge" hacia las negativas.
              </p>
              <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                <strong>En el simulador:</strong> Cuando seleccionas "Fuente puntual" o "Dipolo", 
                ves cómo el campo eléctrico se origina desde un punto de carga.
              </p>
            </div>
          </div>
        </div>

        {/* Ecuación 2: No monopolos magnéticos */}
        <div className="space-y-2 p-4 rounded-lg bg-gradient-to-r from-pink-900/20 to-transparent border-l-2 border-pink-500">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🧲</span>
            <div className="flex-1">
              <h3 className="font-semibold text-pink-400 mb-1">2. Ley de Gauss para el Magnetismo</h3>
              <code className="text-xs bg-slate-950/50 px-2 py-1 rounded">∇·B = 0</code>
              <p className="text-slate-400 mt-2 text-xs leading-relaxed">
                <strong>Significado:</strong> No existen "monopolos magnéticos" (cargas magnéticas aisladas). 
                Las líneas de campo magnético siempre forman bucles cerrados.
              </p>
              <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                <strong>En el simulador:</strong> El campo magnético B forma patrones circulares 
                perpendiculares al campo eléctrico, nunca termina en un punto.
              </p>
            </div>
          </div>
        </div>

        {/* Ecuación 3: Ley de Faraday */}
        <div className="space-y-2 p-4 rounded-lg bg-gradient-to-r from-purple-900/20 to-transparent border-l-2 border-purple-500">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🔄</span>
            <div className="flex-1">
              <h3 className="font-semibold text-purple-400 mb-1">3. Ley de Faraday (Inducción Electromagnética)</h3>
              <code className="text-xs bg-slate-950/50 px-2 py-1 rounded">∇×E = -∂B/∂t</code>
              <p className="text-slate-400 mt-2 text-xs leading-relaxed">
                <strong>Significado:</strong> Un campo magnético que cambia en el tiempo crea un campo eléctrico. 
                Esta es la clave de los generadores eléctricos.
              </p>
              <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                <strong>Relación crucial:</strong> Cuando aumentas la <span className="text-cyan-400 font-semibold">frecuencia</span>, 
                el campo magnético cambia más rápido (∂B/∂t aumenta), lo que induce un campo eléctrico más fuerte.
              </p>
            </div>
          </div>
        </div>

        {/* Ecuación 4: Ley de Ampère-Maxwell */}
        <div className="space-y-2 p-4 rounded-lg bg-gradient-to-r from-amber-900/20 to-transparent border-l-2 border-amber-500">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚡🧲</span>
            <div className="flex-1">
              <h3 className="font-semibold text-amber-400 mb-1">4. Ley de Ampère-Maxwell</h3>
              <code className="text-xs bg-slate-950/50 px-2 py-1 rounded">∇×B = μ₀J + μ₀ε₀∂E/∂t</code>
              <p className="text-slate-400 mt-2 text-xs leading-relaxed">
                <strong>Significado:</strong> Un campo eléctrico que cambia en el tiempo crea un campo magnético 
                (¡Maxwell añadió el término ∂E/∂t!). También las corrientes eléctricas crean campos magnéticos.
              </p>
              <p className="text-slate-400 mt-1 text-xs leading-relaxed">
                <strong>El descubrimiento crucial:</strong> Esta ecuación, combinada con la de Faraday, 
                muestra que E y B se regeneran mutuamente, creando ondas que viajan por el espacio.
              </p>
            </div>
          </div>
        </div>

        {/* Síntesis */}
        <div className="p-4 rounded-lg bg-gradient-to-br from-cyan-900/30 via-purple-900/30 to-pink-900/30 border border-slate-700">
          <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
            <span>💡</span>
            La magia de la propagación electromagnética
          </h3>
          <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <p>
              <strong className="text-cyan-400">Las ecuaciones 3 y 4 son las claves:</strong>
            </p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Un campo eléctrico <span className="text-cyan-400">E</span> cambiante crea un campo magnético <span className="text-pink-400">B</span></li>
              <li>Ese campo magnético <span className="text-pink-400">B</span> cambiante crea un nuevo campo eléctrico <span className="text-cyan-400">E</span></li>
              <li>Este proceso se repite infinitamente, propagando la onda por el espacio</li>
              <li>La velocidad de propagación es <strong>c = 1/√(μ₀ε₀) ≈ 300,000 km/s</strong> (¡la velocidad de la luz!)</li>
            </ul>
            <p className="mt-3 pt-3 border-t border-slate-700">
              <strong>En el simulador:</strong> Cuando ajustas la <span className="text-cyan-400 font-semibold">frecuencia</span> y 
              la <span className="text-pink-400 font-semibold">amplitud</span>, estás controlando qué tan rápido oscilan 
              y qué tan intensos son estos campos que se regeneran mutuamente.
            </p>
          </div>
        </div>

        {/* Experimento sugerido */}
        <div className="p-3 rounded-lg bg-slate-950/50 border border-emerald-800/50">
          <h3 className="font-semibold text-emerald-400 mb-2 text-sm flex items-center gap-2">
            <span>🔬</span>
            Prueba esto en el simulador
          </h3>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-400">
            <li>Aumenta la <strong>frecuencia</strong> → Los campos oscilan más rápido</li>
            <li>Aumenta la <strong>amplitud</strong> → Los campos son más intensos</li>
            <li>Cambia entre <strong>Onda plana</strong>, <strong>Fuente puntual</strong> y <strong>Dipolo</strong> para ver diferentes geometrías</li>
            <li>Activa/desactiva los campos E y B para ver cada uno por separado</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
