import Link from 'next/link';

export default function BloqueBuilderPage() {
  return (
    <div className="min-h-screen bg-bloom-fondo text-[#3E2C29] font-sans flex flex-col">
      <nav className="w-full py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <div className="text-2xl font-serif font-bold text-[#3E2C29]">BloomAcademy</div>
        </Link>
        <Link href="/asesoria" className="px-6 py-2 bg-[#7C1F2B] text-white font-medium rounded-full hover:opacity-90 transition shadow-sm">Asesoría Gratuita</Link>
      </nav>
      <main className="flex-grow max-w-4xl mx-auto px-8 py-20 flex-grow">
        <Link href="/" className="text-bloom-moca hover:text-[#3E2C29] text-sm font-medium mb-8 inline-block">&larr; Volver a programas</Link>
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif font-bold mb-4 text-[#3E2C29]">Bloque Builder <span className="block text-2xl mt-2 font-normal text-bloom-moca">(Interacción)</span></h1>
          <p className="text-xl text-bloom-moca">Duración estimada: Semanas 7–12</p>
        </div>
        
        <div className="bg-[#7C1F2B]/10 p-10 rounded-[2.5rem] border-2 border-[#7C1F2B]/20 shadow-sm mb-12">
          <h2 className="text-2xl font-bold mb-6 text-[#3E2C29] border-b border-[#7C1F2B]/20 pb-4">Objetivo: Construir tus bases para interactuar</h2>
          <div className="space-y-8 text-[#3E2C29]">
            <div>
              <h3 className="text-xl font-bold mb-3">1. Estructuras de Frases</h3>
              <p>Aprende a presentarte, dar información personal, expresar preferencias y describir tu entorno con seguridad.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">2. Retención Acelerada</h3>
              <p>Uso de Flashcards digitales y actividades de respuesta física rápida (TPR) para asimilar conceptos sin memorizar reglas aburridas.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">3. Verbos de Acción</h3>
              <p>Dominio de los verbos fundamentales para la supervivencia diaria y laboral.</p>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <Link href="/asesoria" className="inline-block px-10 py-5 bg-[#7C1F2B] text-white font-bold rounded-full hover:opacity-90 transition shadow-md text-lg">Solicitar Asesoría Gratuita</Link>
        </div>
      </main>

      <footer className="bg-bloom-oscuro text-bloom-fondo py-12 text-center text-sm opacity-80 mt-12">
        © 2026 Bloom Academy. Todos los derechos reservados.
      </footer>
    </div>
  )
}