import Link from 'next/link';

export default function RegistroPage() {
  return (
    <main className="min-h-screen bg-bloom-fondo flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-bloom-beige w-full max-w-md">
        <h1 className="text-3xl font-serif font-bold text-bloom-oscuro mb-2 text-center">Crea tu cuenta</h1>
        <p className="text-bloom-moca text-center mb-8">Estás a un paso de dominar el inglés.</p>
        <form className="flex flex-col gap-5">
          <input type="text" className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-bloom-moca" placeholder="Nombre completo" />
          <input type="email" className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-bloom-moca" placeholder="Correo electrónico" />
          <select className="w-full p-4 rounded-xl bg-bloom-fondo border border-bloom-beige focus:outline-none focus:border-bloom-moca text-bloom-moca">
            <option>Nivel Básico</option>
            <option>Nivel Intermedio</option>
            <option>Nivel Avanzado</option>
          </select>
          <Link href="/dashboard" className="w-full bg-bloom-verde text-bloom-oscuro font-bold py-4 rounded-full hover:opacity-80 transition text-center mt-2">Registrarme y Ver Bloques</Link>
        </form>
        <div className="text-center mt-6">
          <Link href="/login" className="text-bloom-moca hover:text-bloom-oscuro transition font-medium">¿Ya tienes cuenta? Inicia sesión</Link>
        </div>
      </div>
    </main>
  )
}
