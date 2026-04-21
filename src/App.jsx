import React, { useMemo, useState } from "react";
import {
  Coffee,
  ShoppingBag,
  Plus,
  Minus,
  MapPin,
  Clock3,
  Star,
  Phone,
  Globe,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Store,
  ChefHat,
  Send,
  Quote,
} from "lucide-react";

const BUSINESS = {
  name: "Café Artisan",
  tagline: "Pedidos rápidos, café excepcional",
  description:
    "Especialistas en café de especialidad, desayunos artesanales y experiencias acogedoras. Ordena desde tu celular y recoge en tienda o solicita por WhatsApp.",
  whatsapp: "50212345678",
  phone: "+502 1234 5678",
  email: "hola@cafeartisan.com",
  instagram: "cafeartisan",
  facebook: "CafeArtisanGT",
  hours: "Lun - Dom · 7:00 AM - 9:00 PM",
  address: "Zona 10, Ciudad de Guatemala",
  rating: 4.9,
  reviews: 128,
};

const MENU = [
  {
    id: 1,
    name: "Capuchino Italiano",
    price: 28,
    category: "Bebidas",
    badge: "Favorito",
    description: "Espresso intenso con leche vaporizada y espuma cremosa.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Latte Vainilla",
    price: 32,
    category: "Bebidas",
    badge: "Nuevo",
    description: "Café suave con leche cremosa y esencia natural de vainilla.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Flat White",
    price: 25,
    category: "Bebidas",
    badge: "Top",
    description: "Doble shot de espresso con microespuma sedosa.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Croissant de Mantequilla",
    price: 18,
    category: "Panadería",
    badge: "Artesanal",
    description: "Hojaldre dorado, crujiente por fuera y suave por dentro.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Toast de Aguacate",
    price: 36,
    category: "Desayunos",
    badge: "Popular",
    description: "Pan artesanal, aguacate fresco, semillas y toque cítrico.",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Cheesecake de Frutos Rojos",
    price: 30,
    category: "Postres",
    badge: "Chef",
    description: "Cremoso, equilibrado y terminado con frutos rojos.",
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "María G.",
    text: "Todo llegó rápido y el pedido por WhatsApp fue facilísimo. El café increíble.",
  },
  {
    id: 2,
    name: "Andrés L.",
    text: "La página se siente moderna y ordenar tarda menos de un minuto.",
  },
  {
    id: 3,
    name: "Sofía P.",
    text: "Perfecto para ver el menú, precios y pedir sin estar preguntando por chat.",
  },
];

const CATEGORIES = ["Todos", "Bebidas", "Panadería", "Desayunos", "Postres"];

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [notes, setNotes] = useState("");

  const filteredMenu =
    activeCategory === "Todos"
      ? MENU
      : MENU.filter((item) => item.category === activeCategory);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const sendWhatsAppOrder = () => {
    if (!cart.length) return;

    let message = `Hola, quiero hacer un pedido en ${BUSINESS.name}%0A%0A`;

    if (customerName.trim()) {
      message += `Nombre: ${customerName.trim()}%0A`;
    }

    message += `Pedido:%0A`;

    cart.forEach((item) => {
      message += `• ${item.quantity} x ${item.name} — Q${
        item.price * item.quantity
      }%0A`;
    });

    message += `%0ATotal: Q${subtotal}%0A`;

    if (notes.trim()) {
      message += `Indicaciones: ${notes.trim()}%0A`;
    }

    message += `%0AGracias. Quedo atento(a) a la confirmación.`;

    window.open(
      `https://wa.me/${BUSINESS.whatsapp}?text=${message}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f3ee] text-stone-900">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-80px] top-[-80px] h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="absolute right-[-100px] top-[180px] h-80 w-80 rounded-full bg-orange-200/20 blur-3xl" />
        <div className="absolute bottom-[-120px] left-[20%] h-80 w-80 rounded-full bg-rose-100/40 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/40 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-900 text-white shadow-lg">
              <Coffee size={22} />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight sm:text-lg">
                {BUSINESS.name}
              </h1>
              <p className="text-xs text-stone-500">{BUSINESS.tagline}</p>
            </div>
          </div>

          <a
            href="#pedido"
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-stone-800"
          >
            <ShoppingBag size={16} />
            Pedido
            {cartCount > 0 && (
              <span className="rounded-full bg-amber-400 px-2 py-0.5 text-xs font-bold text-stone-900">
                {cartCount}
              </span>
            )}
          </a>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-12">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-1 text-sm font-medium text-stone-700 shadow-sm">
              <Sparkles size={14} className="text-amber-600" />
              Pedidos directos por WhatsApp
            </div>

            <h2 className="max-w-2xl text-4xl font-black leading-tight tracking-tight text-stone-900 sm:text-5xl">
              Un menú digital que sí se ve
              <span className="block text-amber-700">premium y vende más</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-stone-600 sm:text-lg">
              {BUSINESS.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-stone-600">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm">
                <Clock3 size={16} className="text-amber-700" />
                {BUSINESS.hours}
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm">
                <MapPin size={16} className="text-amber-700" />
                {BUSINESS.address}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-2xl bg-stone-900 px-5 py-3 font-semibold text-white shadow-lg transition hover:translate-y-[-1px] hover:bg-stone-800"
              >
                Ver menú
                <ArrowRight size={18} />
              </a>

              <a
                href={`https://wa.me/${BUSINESS.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 bg-white px-5 py-3 font-semibold text-stone-800 transition hover:border-stone-900"
              >
                <MessageCircle size={18} />
                Escribir por WhatsApp
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-md">
              <div className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-stone-100">
                <p className="text-2xl font-black text-stone-900">
                  {BUSINESS.rating}
                </p>
                <p className="mt-1 text-sm text-stone-500">Calificación</p>
              </div>
              <div className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-stone-100">
                <p className="text-2xl font-black text-stone-900">
                  {BUSINESS.reviews}+
                </p>
                <p className="mt-1 text-sm text-stone-500">Reseñas</p>
              </div>
              <div className="rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-stone-100">
                <p className="text-2xl font-black text-stone-900">Fast</p>
                <p className="mt-1 text-sm text-stone-500">Pedido rápido</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-4 top-10 hidden rounded-2xl bg-white px-4 py-3 shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-green-600" />
                <div>
                  <p className="text-sm font-bold text-stone-900">
                    Pedido simplificado
                  </p>
                  <p className="text-xs text-stone-500">
                    Menos fricción, más conversiones
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white p-3 shadow-2xl shadow-stone-300/40">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <img
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80"
                    alt="Café premium"
                    className="h-72 w-full object-cover sm:h-full"
                  />
                </div>
                <div className="grid gap-3">
                  <div className="rounded-[1.5rem] bg-stone-900 p-5 text-white">
                    <div className="mb-4 flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <h3 className="text-2xl font-black">
                      Diseño elegante + pedido directo
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-stone-300">
                      Ideal para cafeterías, panaderías, dark kitchens o negocios
                      locales que venden por WhatsApp.
                    </p>
                  </div>

                  <div className="rounded-[1.5rem] bg-amber-100 p-5">
                    <div className="flex items-center gap-2 text-amber-900">
                      <Store size={18} />
                      <p className="text-sm font-bold uppercase tracking-wide">
                        Experiencia de marca
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-amber-950/80">
                      Tu negocio se ve más profesional, transmite confianza y
                      ayuda a cerrar pedidos sin perder tiempo respondiendo todo
                      manualmente.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <Coffee size={22} />
              </div>
              <h3 className="font-bold text-stone-900">Menú claro y atractivo</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Fotos, categorías, precios y descripciones con una presentación
                visual más premium.
              </p>
            </div>

            <div className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <MessageCircle size={22} />
              </div>
              <h3 className="font-bold text-stone-900">Pedido por WhatsApp</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                El cliente selecciona productos y envía el pedido ya estructurado
                en un solo clic.
              </p>
            </div>

            <div className="rounded-3xl border border-white/60 bg-white/80 p-5 shadow-sm">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <ChefHat size={22} />
              </div>
              <h3 className="font-bold text-stone-900">Ideal para negocios reales</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Perfecto para cafeterías, brunch spots, repostería y comercios
                locales que quieren verse mejor.
              </p>
            </div>
          </div>
        </section>

        <section
          id="menu"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                Menú
              </p>
              <h3 className="mt-2 text-3xl font-black tracking-tight text-stone-900">
                Descubre nuestras especialidades
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeCategory === cat
                      ? "bg-stone-900 text-white shadow-lg"
                      : "bg-white text-stone-700 ring-1 ring-stone-200 hover:ring-stone-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredMenu.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-[1.8rem] border border-white/60 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-stone-200"
              >
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-stone-800 shadow">
                    {item.badge}
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                        {item.category}
                      </p>
                      <h4 className="text-xl font-black tracking-tight text-stone-900">
                        {item.name}
                      </h4>
                    </div>
                    <span className="rounded-2xl bg-amber-50 px-3 py-2 text-sm font-black text-amber-700">
                      Q{item.price}
                    </span>
                  </div>

                  <p className="text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>

                  <button
                    onClick={() => addToCart(item)}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-4 py-3 font-semibold text-white transition hover:bg-amber-700"
                  >
                    <Plus size={18} />
                    Agregar al pedido
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-stone-900 px-6 py-10 text-white sm:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
                  ¿Por qué elegirnos?
                </p>
                <h3 className="mt-2 text-3xl font-black tracking-tight">
                  Más que café: una experiencia rápida, simple y bonita
                </h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-stone-300 sm:text-base">
                  Un buen sitio no solo informa. También transmite marca,
                  confianza y hace que el cliente llegue más rápido al pedido.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    "Diseño moderno y atractivo",
                    "Pedido directo por WhatsApp",
                    "Carga rápida en celular",
                    "Ideal para presentar menú y promociones",
                  ].map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 rounded-2xl bg-white/5 p-4"
                    >
                      <CheckCircle2 className="mt-0.5 text-amber-400" size={18} />
                      <p className="text-sm text-stone-200">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4">
                {TESTIMONIALS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5"
                  >
                    <Quote size={18} className="text-amber-400" />
                    <p className="mt-3 text-sm leading-7 text-stone-200">
                      {item.text}
                    </p>
                    <p className="mt-3 text-sm font-bold text-white">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="pedido"
          className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[2rem] border border-white/60 bg-white/85 p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                Pedido
              </p>
              <h3 className="mt-2 text-3xl font-black tracking-tight text-stone-900">
                Finaliza tu pedido en segundos
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
                Agrega tus productos, escribe tu nombre y cualquier indicación
                especial. Luego envíalo directamente por WhatsApp.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-700">
                    Tu nombre
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Lucía"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-stone-700">
                    Teléfono de contacto
                  </label>
                  <input
                    type="text"
                    defaultValue={BUSINESS.phone}
                    className="w-full rounded-2xl border border-stone-200 bg-stone-100 px-4 py-3 text-sm text-stone-500 outline-none"
                    disabled
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold text-stone-700">
                  Indicaciones especiales
                </label>
                <textarea
                  rows="4"
                  placeholder="Ej. sin azúcar, recoger a las 4:30 PM, etc."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm outline-none transition focus:border-stone-900 focus:bg-white"
                />
              </div>
            </div>

            <aside className="rounded-[2rem] border border-white/60 bg-white p-6 shadow-xl shadow-stone-200/50">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
                    Resumen
                  </p>
                  <h4 className="mt-1 text-2xl font-black text-stone-900">
                    Tu carrito
                  </h4>
                </div>
                <div className="rounded-2xl bg-stone-900 px-3 py-2 text-sm font-bold text-white">
                  {cartCount} item{cartCount === 1 ? "" : "s"}
                </div>
              </div>

              {cart.length === 0 ? (
                <div className="rounded-3xl bg-stone-50 p-6 text-center">
                  <ShoppingBag className="mx-auto text-stone-400" size={36} />
                  <p className="mt-3 font-semibold text-stone-700">
                    Tu carrito está vacío
                  </p>
                  <p className="mt-1 text-sm text-stone-500">
                    Agrega productos del menú para comenzar tu pedido.
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-3xl border border-stone-100 bg-stone-50 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-bold text-stone-900">{item.name}</p>
                            <p className="text-sm text-stone-500">
                              Q{item.price} c/u
                            </p>
                          </div>
                          <p className="font-black text-stone-900">
                            Q{item.price * item.quantity}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-stone-200 bg-white">
                            <button
                              onClick={() => decreaseQty(item.id)}
                              className="px-3 py-2 text-stone-700 transition hover:bg-stone-100"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="min-w-[40px] text-center text-sm font-bold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => increaseQty(item.id)}
                              className="px-3 py-2 text-stone-700 transition hover:bg-stone-100"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 border-t border-dashed border-stone-200 pt-5">
                    <div className="flex items-center justify-between text-sm text-stone-600">
                      <span>Subtotal</span>
                      <span>Q{subtotal}</span>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-lg font-black text-stone-900">
                      <span>Total</span>
                      <span>Q{subtotal}</span>
                    </div>

                    <button
                      onClick={sendWhatsAppOrder}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 px-4 py-4 font-bold text-white shadow-lg shadow-green-200 transition hover:bg-green-700"
                    >
                      <Send size={18} />
                      Enviar pedido por WhatsApp
                    </button>
                  </div>
                </>
              )}
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="rounded-3xl bg-stone-50 p-5 transition hover:bg-stone-100"
            >
              <Phone size={20} className="text-amber-700" />
              <p className="mt-3 text-sm text-stone-500">Teléfono</p>
              <p className="font-bold text-stone-900">{BUSINESS.phone}</p>
            </a>

            <a
              href={`https://instagram.com/${BUSINESS.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-3xl bg-stone-50 p-5 transition hover:bg-stone-100"
            >
              <Globe size={20} className="text-amber-700" />
              <p className="mt-3 text-sm text-stone-500">Instagram</p>
              <p className="font-bold text-stone-900">@{BUSINESS.instagram}</p>
            </a>

            <a
              href={`https://facebook.com/${BUSINESS.facebook}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-3xl bg-stone-50 p-5 transition hover:bg-stone-100"
            >
              <MessageCircle size={20} className="text-amber-700" />
              <p className="mt-3 text-sm text-stone-500">Facebook</p>
              <p className="font-bold text-stone-900">{BUSINESS.facebook}</p>
            </a>

            <div className="rounded-3xl bg-stone-50 p-5">
              <MapPin size={20} className="text-amber-700" />
              <p className="mt-3 text-sm text-stone-500">Ubicación</p>
              <p className="font-bold text-stone-900">{BUSINESS.address}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}