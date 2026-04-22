import Link from 'next/link';

export default function MetodoPage() {
  return (
    <div className="min-h-screen bg-bloom-fondo text-[#3E2C29] font-sans">
      <nav className="w-full py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <div className="text-2xl font-serif font-bold text-[#3E2C29]">BloomAcademy</div>
        </Link>
        <Link href="/asesoria" className="px-6 py-2 bg-[#7C1F2B] text-white font-medium rounded-full hover:opacity-90 transition shadow-sm">Asesoría Gratuita</Link>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif font-bold mb-6 text-[#3E2C29]">El Método Bloom</h1>
          <p className="text-xl text-bloom-moca max-w-3xl mx-auto">Un sistema diseñado para la autonomía del alumno, basado en la ciencia del aprendizaje acelerado.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          
          {/* Recuadro Unificado: Burdeos transparente y borde burdeos */}
          <div className="bg-[#7C1F2B]/10 p-12 rounded-[3rem] border-2 border-[#7C1F2B]/20">
            <h2 className="text-3xl font-serif font-bold mb-6 text-[#7C1F2B]">Aprendizaje por Bloques</h2>
            <p className="text-lg text-bloom-moca leading-relaxed mb-6">Olvídate de pagar semestres enteros. Dividimos el idioma en bloques de objetivos específicos. Pagas por un bloque, lo dominas, y solo entonces decides si quieres el siguiente.</p>
            <ul className="space-y-3 font-bold text-[#3E2C29]">
              <li>• Horarios a elección según disponibilidad</li>
              <li>• Sin contratos de permanencia</li>
              <li>• Enfoque 100% conversacional</li>
            </ul>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl font-serif font-bold text-[#3E2C29]">La Ruta al Éxito</h2>
            <div className="flex gap-6">
              <div className="bg-bloom-oscuro text-bloom-fondo w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</div>
              <div>
                <h3 className="font-bold text-xl mb-1 text-[#3E2C29]">Asesoría Inicial</h3>
                <p className="text-bloom-moca">Conversamos sobre tus objetivos y nivel actual para ubicarte en el bloque correcto.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-bloom-oscuro text-bloom-fondo w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</div>
              <div>
                <h3 className="font-bold text-xl mb-1 text-[#3E2C29]">Diseño de Bloque</h3>
                <p className="text-bloom-moca">Creamos un plan personalizado según tus debilidades.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-bloom-oscuro text-bloom-fondo w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</div>
              <div>
                <h3 className="font-bold text-xl mb-1 text-[#3E2C29]">Clases en Vivo</h3>
                <p className="text-bloom-moca">Sesiones vía Zoom enfocadas en el habla activa.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-bloom-oscuro text-bloom-fondo py-12 text-center text-sm opacity-80 mt-12">
        © 2026 Bloom Academy. Todos los derechos reservados.
      </footer>
    </div>
  )
}