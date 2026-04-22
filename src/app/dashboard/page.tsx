import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-bloom-fondo text-[#3E2C29] font-sans flex flex-col relative">
      <nav className="w-full py-6 px-8 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <div className="text-2xl font-serif font-bold text-[#3E2C29]">BloomAcademy</div>
        </Link>
        <div className="flex gap-6 items-center flex-wrap justify-center font-medium">
          <Link href="/quienes-somos" className="text-bloom-moca hover:text-[#3E2C29] transition">Quiénes somos</Link>
          <Link href="/metodo" className="text-bloom-moca hover:text-[#3E2C29] transition">El Método</Link>
          <span className="text-[#3E2C29] bg-bloom-beige px-4 py-1 rounded-full text-sm font-bold">Hola, Alumno</span>
          <Link href="/" className="text-bloom-moca hover:text-red-700 transition">Cerrar Sesión</Link>
        </div>
      </nav>

      <main className="flex-grow p-8">
        <div className="max-w-6xl mx-auto">
          <header className="mb-12">
            <h1 className="text-4xl font-serif font-bold text-[#3E2C29]">Portal del Alumno</h1>
            <p className="text-bloom-moca mt-2 text-lg">Gestiona tus bloques y continúa tu aprendizaje.</p>
          </header>

          <section className="mb-16">
            <h2 className="text-2xl font-serif font-bold text-[#3E2C29] mb-6">Tus Bloques Activos</h2>
            {/* Recuadro Unificado: Burdeos transparente y borde burdeos */}
            <div className="bg-[#7C1F2B]/10 p-10 rounded-[2rem] border-2 border-[#7C1F2B]/20 flex items-center justify-center shadow-sm">
              <p className="text-[#7C1F2B] font-medium text-lg text-center">No tienes bloques activos. Solicita la activación a tu asesor académico.</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-serif font-bold text-[#3E2C29] mb-6">Nuestros Bloques</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Starter: Blanco. Botón Burdeos */}
              <div className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-md transition border border-bloom-beige flex flex-col">
                <h3 className="text-xl font-bold text-[#3E2C29] mb-2">Bloque A1: Fundamentos</h3>
                <p className="text-bloom-moca mb-8 flex-grow">Estructuras básicas, vocabulario esencial y pronunciación inicial.</p>
                <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer" className="w-full bg-[#7C1F2B] text-white font-bold py-3 rounded-full hover:opacity-90 transition text-center block">Solicitar Activación</a>
              </div>

              {/* Builder: Burdeos Clarito Transparente. Botón Burdeos */}
              <div className="bg-[#7C1F2B]/10 p-8 rounded-[2rem] shadow-sm hover:shadow-md transition border-2 border-[#7C1F2B]/20 flex flex-col">
                <h3 className="text-xl font-bold text-[#3E2C29] mb-2">Bloque B1: Conversación</h3>
                <p className="text-bloom-moca mb-8 flex-grow">Fluidez en situaciones cotidianas, tiempos verbales compuestos.</p>
                <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer" className="w-full bg-[#7C1F2B] text-white font-bold py-3 rounded-full hover:opacity-90 transition text-center block">Solicitar Activación</a>
              </div>

              {/* Speaker: Marrón Clarito. Botón Burdeos */}
              <div className="bg-[#E8DCCA] p-8 rounded-[2rem] shadow-sm hover:shadow-md transition border border-transparent flex flex-col">
                <h3 className="text-xl font-bold text-[#3E2C29] mb-2">Bloque C1: Business</h3>
                <p className="text-bloom-moca mb-8 flex-grow">Inglés corporativo, redacción de correos formales y entrevistas.</p>
                <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer" className="w-full bg-[#7C1F2B] text-white font-bold py-3 rounded-full hover:opacity-90 transition text-center block">Solicitar Activación</a>
              </div>

            </div>
          </section>
        </div>
      </main>

      {/* Footer Global Integrado */}
      <footer className="bg-bloom-oscuro text-bloom-fondo py-12 text-center text-sm opacity-80 mt-12">
        © 2026 Bloom Academy. Todos los derechos reservados.
      </footer>
    </div>
  )
}