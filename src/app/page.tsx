import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-bloom-fondo text-[#3E2C29] font-sans selection:bg-[#7C1F2B]/20 relative">
      
      {/* Botón Flotante WhatsApp */}
      <a href="https://wa.me/56912345678" target="_blank" className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform z-50">
        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c-.003 1.396.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
      </a>

      {/* 1. Nav Principal */}
      <nav className="w-full py-6 px-8 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-4 bg-bloom-fondo">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <div className="text-2xl font-serif font-bold text-[#3E2C29]">BloomAcademy</div>
        </div>
        <div className="flex gap-6 items-center flex-wrap justify-center font-medium">
          <Link href="/quienes-somos" className="text-bloom-moca hover:text-[#3E2C29] transition">Quiénes somos</Link>
          <Link href="/metodo" className="text-bloom-moca hover:text-[#3E2C29] transition">El Método</Link>
          <Link href="/login" className="text-bloom-moca hover:text-[#3E2C29] transition">Portal Alumnos</Link>
          <Link href="/asesoria" className="px-6 py-2 bg-[#7C1F2B] text-white rounded-full hover:opacity-90 transition shadow-sm">Asesoría Gratuita</Link>
        </div>
      </nav>

      {/* 2. Welcome Banner */}
      <section 
        className="w-full h-[40vh] md:h-[50vh] bg-cover bg-center relative"
        style={{ backgroundImage: "url('/welcome-banner.jpg')" }}
      >
        <div className="absolute bottom-0 left-0 md:bottom-12 md:left-0 bg-[#7C1F2B] pl-8 pr-12 py-5 md:pl-16 md:pr-20 md:py-6 shadow-2xl">
          <h1 className="text-white text-3xl md:text-5xl font-serif font-bold">
            Welcome to Bloom Academy
          </h1>
        </div>
      </section>

      {/* 3. Banner "Aprende Inglés de Verdad" */}
      <section className="w-full py-20 relative bg-bloom-fondo">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-xl shadow-lg p-10 md:p-16 text-center border border-bloom-beige">
            <div className="flex justify-center mb-6">
              <img src="/logo.svg" alt="Lotus Icon" className="w-16 h-16 opacity-90" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#3E2C29] mb-6">
              Aprende inglés de verdad. Diseñamos tu ruta.
            </h2>
            
            <p className="text-lg text-bloom-moca mb-10 max-w-2xl mx-auto leading-relaxed">
              Programas intensivos para adultos. Conversa sin costo con un asesor académico y descubre la ruta exacta para alcanzar la fluidez que necesitas.
            </p>
            
            <Link href="/asesoria" className="inline-block px-10 py-4 bg-[#7C1F2B] text-white font-bold rounded-md hover:opacity-90 transition shadow-md text-lg">
              Solicitar Asesoría Gratuita
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Nuestros Programas por Bloques */}
      <section className="max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-[#3E2C29] mb-4">Nuestros Programas por Bloques</h2>
          <p className="text-lg text-bloom-moca">Avanza seguro. Sin contratos largos, pagas lo que estudias.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          
          {/* Tarjeta Bloque Starter */}
          <Link href="/bloque-starter" className="group bg-white rounded-[2.5rem] border border-bloom-beige hover:border-[#7C1F2B] hover:shadow-2xl transition-all overflow-hidden flex flex-col h-full shadow-sm">
            {/* FONDO BLANCO SÓLIDO PARA AISLAR LA IMAGEN */}
            <div className="w-full h-56 bg-white overflow-hidden relative m-0 p-0">
              <img src="/img-starter.jpg" alt="Bloque Starter" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out block" />
            </div>
            {/* FONDO DE TEXTO ESPECÍFICO */}
            <div className="p-10 flex flex-col flex-grow text-center bg-white rounded-b-[2.5rem]">
              <h3 className="text-3xl font-serif font-bold text-[#3E2C29] mb-3">Bloque Starter</h3>
              <p className="text-bloom-moca text-lg flex-grow">Rompe el hielo y da tus primeros pasos en el idioma de forma natural.</p>
              <span className="text-[#7C1F2B] font-bold mt-6 inline-block underline decoration-[#7C1F2B] decoration-2 underline-offset-4 group-hover:text-[#3E2C29] transition-colors">Descubrir Temario &rarr;</span>
            </div>
          </Link>

          {/* Tarjeta Bloque Builder */}
          <Link href="/bloque-builder" className="group bg-white rounded-[2.5rem] border-2 border-[#7C1F2B]/20 hover:border-[#7C1F2B] hover:shadow-2xl transition-all overflow-hidden flex flex-col h-full">
            {/* FONDO BLANCO SÓLIDO PARA AISLAR LA IMAGEN */}
            <div className="w-full h-56 bg-white overflow-hidden relative m-0 p-0">
              <img src="/img-builder.jpg" alt="Bloque Builder" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out block" />
            </div>
            {/* FONDO DE TEXTO ESPECÍFICO (BORDÓ CLARO) */}
            <div className="p-10 flex flex-col flex-grow text-center bg-[#7C1F2B]/10 rounded-b-[2.5rem]">
              <h3 className="text-3xl font-serif font-bold text-[#3E2C29] mb-3">Bloque Builder</h3>
              <p className="text-bloom-moca text-lg flex-grow">Construye frases, domina verbos de acción y comunícate en tu día a día.</p>
              <span className="text-[#7C1F2B] font-bold mt-6 inline-block underline decoration-[#7C1F2B] decoration-2 underline-offset-4 group-hover:text-[#3E2C29] transition-colors">Descubrir Temario &rarr;</span>
            </div>
          </Link>

          {/* Tarjeta Bloque Speaker */}
          <Link href="/bloque-speaker" className="group bg-white rounded-[2.5rem] border border-transparent hover:border-[#7C1F2B] hover:shadow-2xl transition-all overflow-hidden flex flex-col h-full shadow-sm">
            {/* FONDO BLANCO SÓLIDO PARA AISLAR LA IMAGEN */}
            <div className="w-full h-56 bg-white overflow-hidden relative m-0 p-0">
              <img src="/img-speaker.jpg" alt="Bloque Speaker" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out block" />
            </div>
            {/* FONDO DE TEXTO ESPECÍFICO (MARRÓN CLARO) */}
            <div className="p-10 flex flex-col flex-grow text-center bg-[#E8DCCA] rounded-b-[2.5rem]">
              <h3 className="text-3xl font-serif font-bold text-[#3E2C29] mb-3">Bloque Speaker</h3>
              <p className="text-bloom-moca text-lg flex-grow">Alcanza la fluidez y domina conversaciones reales con total confianza.</p>
              <span className="text-[#7C1F2B] font-bold mt-6 inline-block underline decoration-[#7C1F2B] decoration-2 underline-offset-4 group-hover:text-[#3E2C29] transition-colors">Descubrir Temario &rarr;</span>
            </div>
          </Link>

        </div>

        {/* CTA Inferior (Actualizado con Botón Burdeos) */}
        <div className="text-center bg-white p-12 rounded-[2rem] border border-bloom-beige max-w-3xl mx-auto shadow-sm">
          <p className="text-2xl font-bold text-[#3E2C29] mb-8">¿No sabes por qué bloque empezar?</p>
          <Link href="/asesoria" className="px-10 py-5 bg-[#7C1F2B] text-white font-bold rounded-full hover:opacity-90 transition shadow-md inline-block text-lg">
            Hablemos de tus objetivos
          </Link>
        </div>
      </section>

      {/* 5. NUEVO: Sección Nuestro Método (Perfil Académico) */}
      <section className="w-full py-24 bg-white relative border-t border-bloom-beige/50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            {/* Columna de Texto Explicativo */}
            <div className="lg:w-1/2">
              <h2 className="text-5xl font-serif font-bold text-[#3E2C29] mb-6">Nuestro Método</h2>
              <h3 className="text-2xl text-[#7C1F2B] font-medium mb-8">Ciencia aplicada a la fluidez del adulto.</h3>
              
              <p className="text-lg text-bloom-moca mb-6 leading-relaxed">
                En <strong>Bloom Academy</strong> empleamos un enfoque pedagógico disruptivo y orientado a resultados. Nuestro sistema abandona la linealidad ineficiente de los currículos tradicionales en favor de un aprendizaje modular estructurado por <span className="font-bold text-[#3E2C29]">Bloques de Competencia</span>.
              </p>
              
              <p className="text-lg text-bloom-moca mb-10 leading-relaxed">
                Esta arquitectura permite una inmersión lingüística profunda, adaptada a las capacidades cognitivas, el entorno profesional y la disponibilidad de tiempo del estudiante moderno. Pasamos de la teoría gramatical pasiva a la ejecución conversacional activa desde el primer día.
              </p>
              
              <Link href="/metodo" className="text-[#7C1F2B] font-bold text-lg underline decoration-[#7C1F2B] decoration-2 underline-offset-8 hover:text-[#3E2C29] transition-colors">
                Explorar el desglose académico &rarr;
              </Link>
            </div>

            {/* Columna de Pilares (Cards) */}
            <div className="lg:w-1/2 flex flex-col gap-6 w-full">
              
              <div className="bg-bloom-fondo p-8 rounded-2xl shadow-sm border border-bloom-beige flex items-start gap-6 hover:border-[#7C1F2B] transition-colors">
                <div className="w-14 h-14 bg-[#7C1F2B]/10 text-[#7C1F2B] rounded-full flex items-center justify-center font-bold text-2xl flex-shrink-0">1</div>
                <div>
                  <h4 className="text-xl font-bold text-[#3E2C29] mb-2">Diagnóstico Estratégico</h4>
                  <p className="text-bloom-moca leading-relaxed">Identificamos tu nivel comunicativo real y tus barreras lingüísticas para asignarte al bloque exacto que necesitas, optimizando el retorno de tu inversión y tiempo.</p>
                </div>
              </div>
              
              <div className="bg-bloom-fondo p-8 rounded-2xl shadow-sm border border-bloom-beige flex items-start gap-6 hover:border-[#7C1F2B] transition-colors">
                <div className="w-14 h-14 bg-[#7C1F2B]/10 text-[#7C1F2B] rounded-full flex items-center justify-center font-bold text-2xl flex-shrink-0">2</div>
                <div>
                  <h4 className="text-xl font-bold text-[#3E2C29] mb-2">Inmersión Activa</h4>
                  <p className="text-bloom-moca leading-relaxed">Sustituimos la memorización tradicional por técnicas de retención acelerada (TPR) y simulaciones de la vida real (Role Play) en sesiones 100% conversacionales.</p>
                </div>
              </div>

              <div className="bg-bloom-fondo p-8 rounded-2xl shadow-sm border border-bloom-beige flex items-start gap-6 hover:border-[#7C1F2B] transition-colors">
                <div className="w-14 h-14 bg-[#7C1F2B]/10 text-[#7C1F2B] rounded-full flex items-center justify-center font-bold text-2xl flex-shrink-0">3</div>
                <div>
                  <h4 className="text-xl font-bold text-[#3E2C29] mb-2">Autonomía Logística</h4>
                  <p className="text-bloom-moca leading-relaxed">Avanzas por bloque completado con horarios a elección según disponibilidad. Sin contratos de permanencia que amarren tu desarrollo.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      <footer className="bg-bloom-oscuro text-bloom-fondo py-12 text-center text-sm opacity-80">
        © 2026 Bloom Academy. Todos los derechos reservados.
      </footer>
    </div>
  )
}