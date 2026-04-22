import Link from 'next/link';

export default function BloqueStarterPage() {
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
          <h1 className="text-5xl font-serif font-bold mb-4 text-[#3E2C29]">Bloque Starter <span className="block text-2xl mt-2 font-normal text-bloom-moca">(Inmersión)</span></h1>
          <p className="text-xl text-bloom-moca">Duración estimada: Primeras 4–6 semanas</p>
        </div>
        
        <div className="bg-white p-10 rounded-[2.5rem] border border-bloom-beige shadow-sm mb-12">
          <h2 className="text-2xl font-bold mb-6 text-[#3E2C29] border-b border-bloom-beige pb-4">Objetivo: Familiarizarse con el idioma y romper el hielo</h2>
          <div className="space-y-8 text-bloom-moca">
            <div>
              <h3 className="text-xl font-bold text-[#3E2C29] mb-3">1. Vocabulario Fundamental</h3>
              <p>Colores, números, entorno y objetos cotidianos. Metodología de asociación visual directa sin traducción literal.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#3E2C29] mb-3">2. Inmersión Auditiva</h3>
              <p>Ejercicios de repetición con ritmo y entonación natural. Canciones y audios estructurados para adultos.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#3E2C29] mb-3">3. Escucha Activa</h3>
              <p>Consumo de videos cortos para entrenar el oído y asimilar la fonética real del idioma.</p>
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