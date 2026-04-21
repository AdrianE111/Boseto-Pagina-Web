import React, { useState, useEffect } from 'react';
import { Coffee, ShoppingCart, Send, Plus, Trash2, Clock, MapPin, Star, Home, Users, Phone, MapPinned, Globe, MessageCircle, Mail } from 'lucide-react';

const MENU = [
  { id: 1, nombre: 'Capuchino Italiano', precio: 28, desc: 'Espresso con leche vaporizada y mucha espuma.', img: '☕', categoria: 'bebida' },
  { id: 2, nombre: 'Latte Vainilla', precio: 32, desc: 'Suave combinación de café, leche y esencia natural.', img: '🥛', categoria: 'bebida' },
  { id: 3, nombre: 'Flat White', precio: 25, desc: 'Doble shot de espresso con una fina capa de leche.', img: '☕', categoria: 'bebida' },
  { id: 4, nombre: 'Croissant de Mantequilla', precio: 18, desc: 'Hojaldre artesanal recién horneado.', img: '🥐', categoria: 'comida' },
];

const INFO_NEGOCIO = {
  nombre: 'Café Artisan',
  descripcion: 'Especialistas en café de specialty y repostería artesanal desde 2018.',
  telefono: '+502 1234 5678',
  email: 'hola@cafeartisan.com',
  redes: {
    instagram: 'cafeartisan',
    facebook: 'CafeArtisanGT'
  },
  ubicaciones: [
    { nombre: 'Centro Comercial Local', direccion: 'Av. Principal 123, Zona 10' },
    { nombre: 'Plaza Las Americas', direccion: 'Blvd. Los Próceres, Zona 4' }
  ],
  horarios: '7:00 - 21:00'
};

function App() {
  const [carrito, setCarrito] = useState([]);
  const [abierto, setAbierto] = useState(false);
  const [animacionInicial, setAnimacionInicial] = useState(false);
  const [itemsAnimados, setItemsAnimados] = useState([]);
  const [seccionActiva, setSeccionActiva] = useState('inicio');

  useEffect(() => {
    setAnimacionInicial(true);
    let i = 0;
    function animar() {
      setItemsAnimados(prev => [...prev, i]);
      i++;
      if (i < MENU.length) setTimeout(animar, 150);
    }
    animar();
  }, []);

  const total = carrito.reduce((sum, item) => sum + item.precio, 0);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, { ...producto, key: Date.now() }]);
  };

  const eliminarDelCarrito = (key) => {
    setCarrito(carrito.filter(item => item.key !== key));
  };

  const enviarPedido = () => {
    const numero = "50200000000";
    let mensaje = "¡Hola! Me gustaría hacer un pedido:%0A%0A";
    const conteo = {};
    carrito.forEach(item => {
      conteo[item.nombre] = (conteo[item.nombre] || 0) + 1;
    });
    Object.entries(conteo).forEach(([nombre, cantidad]) => {
      const item = MENU.find(m => m.nombre === nombre);
      mensaje += `• ${cantidad}x ${nombre} (Q${item.precio * cantidad})%0A`;
    });
    mensaje += `%0A*Total a pagar: Q${total}*`;
    window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
  };

  const renderContenido = () => {
    switch (seccionActiva) {
      case 'nosotros':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-stone-800">Sobre Nosotros</h2>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center">
                  <Coffee className="text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-stone-800">{INFO_NEGOCIO.nombre}</h3>
                  <p className="text-stone-500 text-sm">Desde 2018</p>
                </div>
              </div>
              <p className="text-stone-600 leading-relaxed">{INFO_NEGOCIO.descripcion}</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-amber-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-black text-amber-600">6+</p>
                  <p className="text-sm text-stone-600">Años de experiencia</p>
                </div>
                <div className="bg-amber-50 rounded-xl p-4 text-center">
                  <p className="text-2xl font-black text-amber-600">50K+</p>
                  <p className="text-sm text-stone-600">Clientes felices</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'contacto':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-stone-800">Contacto</h2>
            </div>
            <div className="space-y-4">
              <a href={`tel:${INFO_NEGOCIO.telefono}`} className="block bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 flex items-center gap-4 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Phone className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-stone-500">Teléfono</p>
                  <p className="font-bold text-stone-800">{INFO_NEGOCIO.telefono}</p>
                </div>
              </a>
              <a href={`mailto:${INFO_NEGOCIO.email}`} className="block bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 flex items-center gap-4 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Mail className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-stone-500">Email</p>
                  <p className="font-bold text-stone-800">{INFO_NEGOCIO.email}</p>
                </div>
              </a>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50">
                <p className="text-sm text-stone-500 mb-3">Redes Sociales</p>
                <div className="flex gap-3">
                  <a href={`https://instagram.com/${INFO_NEGOCIO.redes.instagram}`} target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-xl flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                    <Globe size={20} />
                    <span className="font-medium">Instagram</span>
                  </a>
                  <a href={`https://facebook.com/${INFO_NEGOCIO.redes.facebook}`} target="_blank" rel="noopener noreferrer" className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 rounded-xl flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                    <MessageCircle size={20} />
                    <span className="font-medium">Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      case 'ubicaciones':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="h-8 w-1 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-stone-800">Nuestras Ubicaciones</h2>
            </div>
            <div className="space-y-4">
              {INFO_NEGOCIO.ubicaciones.map((ubicacion) => (
                <div key={ubicacion.direccion} className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                      <MapPinned className="text-amber-600" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-stone-800">{ubicacion.nombre}</h3>
                      <p className="text-stone-500 text-sm">{ubicacion.direccion}</p>
                      <div className="flex items-center gap-1 mt-2 text-green-600 text-sm">
                        <Clock size={14} />
                        <span>{INFO_NEGOCIO.horarios}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <>
            <div className={`flex items-center gap-3 transition-all duration-500 ${animacionInicial ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`} style={{ transitionDelay: '300ms' }}>
              <div className="h-8 w-1 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
              <h2 className="text-2xl font-bold text-stone-800">Nuestra Especialidad</h2>
            </div>
            
            <div className="grid gap-4">
              {MENU.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`group bg-white/70 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/50 flex items-center justify-between hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-500 hover:-translate-y-1 text-left w-full ${itemsAnimados.includes(index) ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                  onClick={() => agregarAlCarrito(item)}
                >
                  <div className="flex gap-4 items-center">
                    <div className="relative">
                      <span className="text-4xl bg-gradient-to-br from-amber-100 to-orange-100 p-3 rounded-2xl block group-hover:scale-110 transition-transform duration-300">{item.img}</span>
                      <div className="absolute inset-0 bg-amber-400/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-stone-800 text-lg">{item.nombre}</h3>
                        <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">{item.categoria}</span>
                      </div>
                      <p className="text-sm text-stone-500 max-w-[180px] leading-relaxed">{item.desc}</p>
                      <p className="text-amber-600 font-bold text-lg mt-1">Q{item.precio}.00</p>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); agregarAlCarrito(item); }}
                    className="w-12 h-12 bg-gradient-to-r from-stone-800 to-stone-700 text-white rounded-xl flex items-center justify-center shadow-lg hover:shadow-stone-500/30 hover:scale-110 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-amber-600 group-hover:to-orange-600"
                  >
                    <Plus size={22} />
                  </button>
                </button>
              ))}
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-stone-100 pb-24">
      {/* Fondo decorativo */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50"></div>
        <div className={`relative max-w-2xl mx-auto px-6 py-6 transition-all duration-700 ${animacionInicial ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-700 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Coffee className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">{INFO_NEGOCIO.nombre}</h1>
                <p className="text-stone-400 text-xs flex items-center gap-1">
                  <Clock size={10} /> {INFO_NEGOCIO.horarios}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setAbierto(!abierto)}
              className="relative group p-2 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105"
            >
              <ShoppingCart size={22} className="text-white" />
              {carrito.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-lg animate-bounce">
                  {carrito.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Info bar */}
      {seccionActiva === 'inicio' && (
        <div className="max-w-2xl mx-auto px-4 -mt-2 relative z-10">
          <div className={`bg-white/80 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-white/50 flex items-center gap-4 transition-all duration-500 ${animacionInicial ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{ transitionDelay: '200ms' }}>
            <div className="flex items-center gap-2 text-stone-600">
              <MapPin size={14} className="text-amber-600" />
              <span className="text-xs font-medium">{INFO_NEGOCIO.ubicaciones[0].nombre}</span>
            </div>
            <div className="h-3 w-px bg-stone-200"></div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={12} className="text-amber-400 fill-amber-400" />
              ))}
              <span className="text-xs text-stone-600 ml-1 font-medium">4.9</span>
            </div>
          </div>
        </div>
      )}

      {/* Contenido principal */}
      <main className="p-4 max-w-2xl mx-auto space-y-6 mt-4 relative">
        {renderContenido()}
      </main>

      {/* Carrito Flotante */}
      {carrito.length > 0 && (
        <div className="fixed bottom-20 left-4 right-4 max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl shadow-stone-500/20 border border-stone-100 overflow-hidden animate-slide-up">
            <div className="p-3 bg-gradient-to-r from-stone-800 to-stone-900 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <ShoppingCart size={16} className="text-white" />
                </div>
                <span className="text-white/80 text-xs font-medium uppercase tracking-wider">Tu Pedido</span>
              </div>
              <span className="text-amber-400 font-black text-xl">Q{total}</span>
            </div>
            
            <div className="max-h-24 overflow-y-auto p-3 space-y-1 bg-stone-50/50">
              {Object.entries(carrito.reduce((acc, item) => {
                acc[item.nombre] = (acc[item.nombre] || 0) + 1;
                return acc;
              }, {})).map(([nombre, cantidad]) => {
                const item = MENU.find(m => m.nombre === nombre);
                return (
                  <div key={nombre} className="flex justify-between items-center group text-sm">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700 font-bold text-xs">{cantidad}</span>
                      <span className="text-stone-700 font-medium">{nombre}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-stone-500 font-medium">Q{item.precio * cantidad}</span>
                      <button 
                        onClick={() => {
                          const keys = carrito.filter(i => i.nombre === nombre).map(i => i.key);
                          eliminarDelCarrito(keys[0]);
                        }}
                        className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <button 
              onClick={enviarPedido}
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white p-4 font-bold flex items-center justify-center gap-2 hover:from-green-600 hover:to-green-700 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 active:scale-[0.98]"
            >
              <Send size={18} className="animate-pulse" />
              <span className="text-base">PEDIR POR WHATSAPP</span>
            </button>
          </div>
        </div>
      )}

      {/* Barra de navegación */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-stone-200 z-50">
        <div className="max-w-2xl mx-auto flex justify-around items-center p-2">
          <button 
            onClick={() => setSeccionActiva('inicio')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${seccionActiva === 'inicio' ? 'text-amber-600 bg-amber-50' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <Home size={22} />
            <span className="text-xs font-medium">Inicio</span>
          </button>
          <button 
            onClick={() => setSeccionActiva('nosotros')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${seccionActiva === 'nosotros' ? 'text-amber-600 bg-amber-50' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <Users size={22} />
            <span className="text-xs font-medium">Nosotros</span>
          </button>
          <button 
            onClick={() => setSeccionActiva('contacto')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${seccionActiva === 'contacto' ? 'text-amber-600 bg-amber-50' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <Phone size={22} />
            <span className="text-xs font-medium">Contacto</span>
          </button>
          <button 
            onClick={() => setSeccionActiva('ubicaciones')}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${seccionActiva === 'ubicaciones' ? 'text-amber-600 bg-amber-50' : 'text-stone-400 hover:text-stone-600'}`}
          >
            <MapPinned size={22} />
            <span className="text-xs font-medium">Ubicaciones</span>
          </button>
        </div>
      </nav>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;