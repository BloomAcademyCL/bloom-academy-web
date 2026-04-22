'use client';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-bloom-fondo text-[#3E2C29] font-sans flex flex-col">
      <nav className="w-full py-6 px-8 flex justify-center items-center max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <img src="/logo.svg" alt="Logo" className="w-8 h-8" />
          <div className="text-2xl font-serif font-bold text-[#3E2C29]">BloomAcademy</div>
        </Link>
      </nav>

      <main className="flex-grow flex items-center justify-center p-6">
        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-xl border border-bloom-beige w-full max-w-md">
          <h1 className="text-4xl font-serif font-bold text-[#3E2C29] mb-3 text-center">Acceso Alumnos</h1>
          <p className="text-bloom-moca mb-8 text-center">Ingresa tus credenciales para acceder a tus bloques.</p>
          
          <form className="flex flex-col gap-5">
            <div>
              <label className="block text-[#3E2C29] font-bold mb-2 ml-1 text-sm">RUT / Identificador *</label>
              <input type="text" required className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-[#7C1F2B] transition" placeholder="Ej. 12.345.678-9" />
            </div>

            <div>
              <label className="block text-[#3E2C29] font-bold mb-2 ml-1 text-sm">Contraseña *</label>
              <input type="password" required className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-[#7C1F2B] transition" placeholder="••••••••" />
            </div>
            
            <button 
              type="button" 
              onClick={() => alert('Autenticación simulada.')} 
              className="w-full bg-[#7C1F2B] text-white font-bold py-4 rounded-full hover:opacity-90 transition text-lg mt-4 shadow-sm"
            >
              Ingresar
            </button>
          </form>
          
          <p className="text-center text-sm text-bloom-moca mt-8 opacity-80">
            © 2026 Bloom Academy.
          </p>
        </div>
      </main>
    </div>
  )
}