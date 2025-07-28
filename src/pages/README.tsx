import React from 'react';
import { ArrowLeft, Code2, FolderOpen, Terminal, AlertTriangle, CheckCircle } from 'lucide-react';

export const README: React.FC = () => {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-mono">
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={handleBack}
            className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors"
          >
            <ArrowLeft size={20} />
            Volver al Portal
          </button>
        </div>

        <h1 className="text-4xl font-bold text-green-400 mb-2">
          📖 Para mi yo del futuro
        </h1>
        <p className="text-gray-400 mb-8">
          Guía completa para modificar el Dev Portal sin romper nada
        </p>

        {/* Sección 1: Cómo ejecutar el proyecto */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-green-300 mb-4 flex items-center gap-2">
            <Terminal size={24} />
            🚀 Cómo ejecutar el proyecto
          </h2>
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-yellow-400 mb-3">Requisitos previos:</h3>
            <ul className="list-disc list-inside text-gray-300 mb-4 space-y-1">
              <li>Node.js instalado (versión 16 o superior)</li>
              <li>npm (viene con Node.js)</li>
              <li>Un editor de código (VS Code recomendado)</li>
            </ul>
            
            <h3 className="text-lg font-semibold text-yellow-400 mb-3">Comandos para ejecutar:</h3>
            <div className="bg-black p-4 rounded border border-gray-600">
              <p className="text-green-400 mb-2"># 1. Instalar dependencias (solo la primera vez)</p>
              <p className="text-white mb-4">npm install</p>
              
              <p className="text-green-400 mb-2"># 2. Ejecutar el proyecto en modo desarrollo</p>
              <p className="text-white mb-4">npm run dev</p>
              
              <p className="text-green-400 mb-2"># 3. Abrir en el navegador la URL que aparece (generalmente http://localhost:5173)</p>
            </div>
          </div>
        </section>

        {/* Sección 2: Agregar favoritos */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-green-300 mb-4 flex items-center gap-2">
            <Code2 size={24} />
            ➕ Cómo agregar un nuevo favorito
          </h2>
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <h3 className="text-lg font-semibold text-yellow-400 mb-3">Pasos a seguir:</h3>
            
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-green-400">1. Abrir el archivo de bookmarks</h4>
                <p className="text-gray-300">Archivo: <code className="bg-gray-700 px-2 py-1 rounded">src/data/bookmarks.tsx</code></p>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-blue-400">2. Encontrar la categoría correcta</h4>
                <p className="text-gray-300">Busca la sección donde quieres agregar tu favorito:</p>
                <ul className="list-disc list-inside text-gray-400 mt-2 ml-4">
                  <li><strong>learning:</strong> YouTube, Duolingo, cursos</li>
                  <li><strong>productivity:</strong> Gmail, Outlook, herramientas de trabajo</li>
                  <li><strong>development:</strong> GitHub, Stack Overflow, herramientas de código</li>
                  <li><strong>tools:</strong> Vercel, Figma, utilidades</li>
                  <li><strong>entertainment:</strong> Facebook, TikTok, entretenimiento</li>
                  <li><strong>communication:</strong> Discord, Slack, chat</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-semibold text-purple-400">3. Agregar el nuevo bookmark</h4>
                <p className="text-gray-300 mb-2">Copia este formato y modifica los valores:</p>
                <div className="bg-black p-4 rounded border border-gray-600">
                  <pre className="text-green-400 text-sm">{`{
  title: "Nombre del Sitio",
  url: "https://ejemplo.com",
  description: "Descripción breve del sitio",
  icon: <Globe size={20} />
}`}</pre>
                </div>
              </div>
              
              <div className="border-l-4 border-orange-500 pl-4">
                <h4 className="font-semibold text-orange-400">4. Iconos disponibles</h4>
                <p className="text-gray-300 mb-2">Puedes usar estos iconos (ya están importados):</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                  <div><code>&lt;Globe /&gt;</code> - Sitios web generales</div>
                  <div><code>&lt;Mail /&gt;</code> - Email</div>
                  <div><code>&lt;Play /&gt;</code> - Videos, streaming</div>
                  <div><code>&lt;Users /&gt;</code> - Redes sociales</div>
                  <div><code>&lt;MessageCircle /&gt;</code> - Chat, comunicación</div>
                  <div><code>&lt;Code2 /&gt;</code> - Programación</div>
                  <div><code>&lt;Database /&gt;</code> - Bases de datos</div>
                  <div><code>&lt;Shield /&gt;</code> - Seguridad</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 3: Crear nueva categoría */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-green-300 mb-4 flex items-center gap-2">
            <FolderOpen size={24} />
            📁 Cómo crear una nueva categoría
          </h2>
          <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-semibold text-green-400">1. Agregar en bookmarks.tsx</h4>
                <p className="text-gray-300 mb-2">En <code className="bg-gray-700 px-2 py-1 rounded">src/data/bookmarks.tsx</code>, agrega una nueva sección:</p>
                <div className="bg-black p-4 rounded border border-gray-600">
                  <pre className="text-green-400 text-sm">{`miNuevaCategoria: [
  {
    title: "Primer Sitio",
    url: "https://ejemplo.com",
    description: "Descripción del sitio",
    icon: <Globe size={20} />
  }
]`}</pre>
                </div>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-blue-400">2. Mostrar en App.tsx</h4>
                <p className="text-gray-300 mb-2">En <code className="bg-gray-700 px-2 py-1 rounded">src/App.tsx</code>, agrega el CategorySection:</p>
                <div className="bg-black p-4 rounded border border-gray-600">
                  <pre className="text-green-400 text-sm">{`<CategorySection
  title="MI NUEVA CATEGORÍA"
  icon={<Globe size={24} />}
  bookmarks={bookmarksData.miNuevaCategoria}
  category="mi-categoria"
/>`}</pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 4: Qué NO tocar */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-red-400 mb-4 flex items-center gap-2">
            <AlertTriangle size={24} />
            ⚠️ QUÉ NO DEBES TOCAR (para no romper nada)
          </h2>
          <div className="bg-red-900/20 p-6 rounded-lg border border-red-500/30">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <AlertTriangle size={16} className="text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-red-400">Archivos de configuración:</strong>
                  <p className="text-gray-300">package.json, vite.config.ts, tailwind.config.js, tsconfig.json</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <AlertTriangle size={16} className="text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-red-400">Componentes del sistema:</strong>
                  <p className="text-gray-300">MatrixRain.tsx, OSTopBar.tsx, Terminal.tsx, BinaryClock.tsx</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <AlertTriangle size={16} className="text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-red-400">Estilos principales:</strong>
                  <p className="text-gray-300">index.css (contiene Tailwind CSS)</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <AlertTriangle size={16} className="text-red-400 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-red-400">Estructura de carpetas:</strong>
                  <p className="text-gray-300">No muevas archivos de lugar ni cambies nombres de carpetas</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 5: Archivos seguros para modificar */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-green-300 mb-4 flex items-center gap-2">
            <CheckCircle size={24} />
            ✅ Archivos SEGUROS para modificar
          </h2>
          <div className="bg-green-900/20 p-6 rounded-lg border border-green-500/30">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle size={16} className="text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-green-400">src/data/bookmarks.tsx</strong>
                  <p className="text-gray-300">Aquí agregas todos tus favoritos y categorías</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <CheckCircle size={16} className="text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-green-400">src/App.tsx</strong>
                  <p className="text-gray-300">Solo para agregar nuevas CategorySection (nuevas categorías)</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <CheckCircle size={16} className="text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <strong className="text-green-400">index.html</strong>
                  <p className="text-gray-300">Solo para cambiar el título de la pestaña del navegador</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 6: Consejos adicionales */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-blue-300 mb-4">💡 Consejos adicionales</h2>
          <div className="bg-blue-900/20 p-6 rounded-lg border border-blue-500/30">
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold">•</span>
                <span><strong>Guarda siempre:</strong> Ctrl+S después de cada cambio</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold">•</span>
                <span><strong>El navegador se actualiza solo:</strong> No necesitas recargar manualmente</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold">•</span>
                <span><strong>Si algo se rompe:</strong> Ctrl+Z para deshacer el último cambio</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold">•</span>
                <span><strong>Comas importantes:</strong> No olvides las comas al final de cada bookmark</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold">•</span>
                <span><strong>URLs completas:</strong> Siempre incluye https:// al principio</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold">•</span>
                <span><strong>Backup:</strong> Haz una copia de bookmarks.tsx antes de cambios grandes</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm border-t border-gray-700 pt-6">
          <p>🚀 Dev Portal Matrix - Creado con React + TypeScript + Tailwind CSS</p>
          <p className="mt-2">Si necesitas ayuda, revisa esta guía paso a paso 📖</p>
        </footer>
      </div>
    </div>
  );
};