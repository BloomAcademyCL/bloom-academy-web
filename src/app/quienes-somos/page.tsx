import Link from 'next/link';

export default function QuienesSomos() {
  return (
    <div className="min-h-screen bg-bloom-fondo text-[#3E2C29] font-sans flex flex-col">
      <nav className="w-full py-6 px-8 flex justify-between items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <div className="text-2xl font-serif font-bold text-[#3E2C29]">BloomAcademy</div>
        </Link>
        <Link href="/asesoria" className="px-6 py-2 bg-[#7C1F2B] text-white font-medium rounded-full hover:opacity-90 transition shadow-sm">Asesoría Gratuita</Link>
      </nav>

      <main className="max-w-4xl mx-auto px-8 py-20 flex-grow">
        <h1 className="text-5xl font-serif font-bold mb-8 text-center text-[#3E2C29]">Nuestra Visión</h1>
        <div className="space-y-8 text-lg text-bloom-moca leading-relaxed">
          <p>En **Bloom Academy**, no creemos en los contratos de 12 meses ni en los libros de texto que llevan juntando polvo desde los años 90. Creemos que el aprendizaje de un idioma debe ser tan dinámico como la vida misma.</p>
          <div className="bg-bloom-beige p-10 rounded-[3rem] my-12 shadow-inner border border-bloom-beige/50">
            <h2 className="text-2xl font-serif font-bold text-[#3E2C29] mb-4">¿Por qué Bloom?</h2>
            <p>Surgimos de la frustración de ver a miles de alumnos chilenos estancados por métodos rígidos que priorizan la gramática sobre la fluidez. Nuestra misión es empoderar a profesionales y estudiantes mediante un sistema de bloques que respeta tu tiempo y tu bolsillo.</p>
          </div>
          <p>Nuestro equipo está compuesto por educadores apasionados y expertos en lingüística aplicada, dedicados a diseñar la ruta más corta entre tu nivel actual y la fluidez total.</p>
        </div>
        
        <div className="text-center mt-16">
          <Link href="/asesoria" className="inline-block px-10 py-5 bg-[#7C1F2B] text-white font-bold rounded-full hover:opacity-90 transition shadow-md text-lg">
            Solicitar Asesoría Gratuita
          </Link>
        </div>
      </main>

      <footer className="bg-bloom-oscuro text-bloom-fondo py-12 text-center text-sm opacity-80 mt-12">
        © 2026 Bloom Academy. Todos los derechos reservados.
      </footer>
    </div>
  )
}