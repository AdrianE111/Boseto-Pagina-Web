import React, { useState } from 'react';
import { Coffee, ShoppingCart, Send, Plus, Trash2 } from 'lucide-react';

const MENU = [
  { id: 1, nombre: 'Capuchino Italiano', precio: 28, desc: 'Espresso con leche vaporizada y mucha espuma.', img: '☕' },
  { id: 2, nombre: 'Latte Vainilla', precio: 32, desc: 'Suave combinación de café, leche y esencia natural.', img: '🥛' },
  { id: 3, nombre: 'Flat White', precio: 25, desc: 'Doble shot de espresso con una fina capa de leche.', img: '☕' },
  { id: 4, nombre: 'Croissant de Mantequilla', precio: 18, desc: 'Hojaldre artesanal recién horneado.', img: '🥐' },
];

function App() {
  const [carrito, setCarrito] = useState([]);
  const [abierto, setAbierto] = useState(false);

  const total = carrito.reduce((sum, item) => sum + item.precio, 0);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito.splice(index, 1);
    setCarrito(nuevoCarrito);
  };

  const enviarPedido = () => {
    const numero = "50200000000"; // Pon aquí tu número o el de tu amigo
    let mensaje = "¡Hola! Me gustaría hacer un pedido:%0A%0A";
    carrito.forEach(item => {
      mensaje += `• ${item.nombre} (Q${item.precio})%0A`;
    });
    mensaje += `%0A*Total a pagar: Q${total}*`;
    window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-32">
      {/* Header */}
      <header className="bg-stone-900 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-center max-w-2xl mx-auto">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Coffee className="text-amber-600" /> Café Demo
            </h1>
            <p className="text-stone-400 text-sm">Menú Interactivo</p>
          </div>
          <button 
            onClick={() => setAbierto(!abierto)}
            className="relative p-2 bg-amber-700 rounded-full"
          >
            <ShoppingCart size={24} />
            {carrito.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {carrito.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Menú */}
      <main className="p-4 max-w-2xl mx-auto space-y-4 mt-4">
        <h2 className="text-xl font-bold text-stone-800 border-b pb-2">Nuestra Especialidad</h2>
        <div className="grid gap-4">
          {MENU.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between border border-stone-200">
              <div className="flex gap-4 items-center">
                <span className="text-4xl bg-stone-100 p-2 rounded-xl">{item.img}</span>
                <div>
                  <h3 className="font-bold text-stone-800">{item.nombre}</h3>
                  <p className="text-xs text-stone-500 max-w-[150px]">{item.desc}</p>
                  <p className="text-amber-700 font-bold mt-1">Q{item.precio}.00</p>
                </div>
              </div>
              <button 
                onClick={() => agregarAlCarrito(item)}
                className="bg-stone-900 text-white p-3 rounded-xl hover:bg-stone-700 transition-colors"
              >
                <Plus size={20} />
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Carrito Flotante */}
      {carrito.length > 0 && (
        <div className="fixed bottom-6 left-4 right-4 max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden">
          <div className="p-4 bg-stone-100 flex justify-between items-center border-b">
            <span className="font-bold text-stone-800 uppercase text-xs tracking-widest">Tu Pedido</span>
            <span className="text-amber-700 font-black text-lg text-right">Q{total}.00</span>
          </div>
          
          <div className="max-h-40 overflow-y-auto p-4 space-y-2">
            {carrito.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm">
                <span className="text-stone-600 tracking-tight">{item.nombre}</span>
                <button onClick={() => eliminarDelCarrito(idx)} className="text-red-400">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <button 
            onClick={enviarPedido}
            className="w-full bg-green-600 text-white p-4 font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-all"
          >
            <Send size={18} /> PEDIR POR WHATSAPP
          </button>
        </div>
      )}
    </div>
  );
}

export default App;