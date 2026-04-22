'use client';
import Link from 'next/link';

export default function AsesoriaPage() {
  return (
    <div className="min-h-screen bg-bloom-fondo text-[#3E2C29] font-sans flex flex-col">
      <nav className="w-full py-6 px-8 flex justify-center items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <div className="text-2xl font-serif font-bold text-[#3E2C29]">BloomAcademy</div>
        </Link>
      </nav>

      <main className="flex-grow flex items-center justify-center p-6">
        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-bloom-beige w-full max-w-xl">
          <Link href="/" className="text-bloom-moca hover:text-[#3E2C29] text-sm font-medium mb-6 inline-block">&larr; Volver al inicio</Link>
          
          <h1 className="text-4xl font-serif font-bold text-[#3E2C29] mb-3">Asesoría Estratégica Gratuita</h1>
          <p className="text-bloom-moca mb-8 text-lg">Déjanos tus datos. Un asesor se comunicará contigo por WhatsApp para entender tus objetivos, resolver tus dudas y recomendarte la ruta ideal para empezar.</p>
          
          <form className="flex flex-col gap-5">
            <div>
              <label className="block text-[#3E2C29] font-bold mb-2 ml-1 text-sm">Nombre completo *</label>
              <input type="text" required className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-[#7C1F2B] transition" placeholder="Ej. Matías Fernández" />
            </div>

            <div>
              <label className="block text-[#3E2C29] font-bold mb-2 ml-1 text-sm">Correo electrónico *</label>
              <input type="email" required className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-[#7C1F2B] transition" placeholder="matias@correo.cl" />
            </div>
            
            <div className="flex gap-4">
              <div className="w-1/3">
                <label className="block text-[#3E2C29] font-bold mb-2 ml-1 text-sm">País</label>
                <select className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-[#7C1F2B] text-[#3E2C29] cursor-pointer">
                  <option value="+56">+56 (CL)</option>
                  <option value="+54">+54 (AR)</option>
                </select>
              </div>
              <div className="w-2/3">
                <label className="block text-[#3E2C29] font-bold mb-2 ml-1 text-sm">WhatsApp / Celular *</label>
                <input type="tel" required className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-[#7C1F2B] transition" placeholder="9 1234 5678" />
              </div>
            </div>

            <div>
              <label className="block text-[#3E2C29] font-bold mb-2 ml-1 text-sm">¿Qué bloque te interesa?</label>
              <select className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-[#7C1F2B] text-[#3E2C29] cursor-pointer">
                <option value="starter">Bloque Starter (Inmersión Inicial)</option>
                <option value="builder">Bloque Builder (Interacción Básica)</option>
                <option value="speaker">Bloque Speaker (Fluidez Intermedia)</option>
                <option value="asesoria">No estoy seguro, necesito asesoría</option>
              </select>
            </div>
            
            <button 
              type="button" 
              onClick={() => alert('Formulario simulado.')} 
              className="w-full bg-[#7C1F2B] text-white font-bold py-4 rounded-full hover:opacity-90 transition text-lg mt-4 shadow-sm"
            >
              Solicitar Contacto Ahora
            </button>
          </form>
          
          <p className="text-center text-xs text-bloom-moca mt-6 opacity-80">
            Tus datos están 100% seguros. Cero spam.
          </p>
        </div>
      </main>
    </div>
  )
}