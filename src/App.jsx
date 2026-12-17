import { useCartStore } from './useCartStore'
import Wildberries from './wildberries'
import Srtik from './srtik'
import Zambyux from './zambyux'

export default function App() {
  const page = useCartStore((state) => state.page)
  const setPage = useCartStore((state) => state.setPage)
  const search = useCartStore((state) => state.search)
  const setSearch = useCartStore((state) => state.setSearch)
  const cart = useCartStore((state) => state.cart)
  const favorites = useCartStore((state) => state.favorites)

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="min-h-screen bg-white">
      {/* Վերևի մանուշակագույն Header */}
      <header className="bg-gradient-to-r from-[#cb11ab] via-[#8b18d1] to-[#481173] text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-[1440px] mx-auto px-4 pt-2 pb-3">
          {/* Վերին բարակ տող */}
          <div className="hidden md:flex items-center justify-between text-xs text-white/90 mb-2">
            <div className="flex items-center gap-4">
              <span>📍 Ереван</span>
              <span>WB Клуб</span>
              <span>Бренды</span>
              <span>Для бизнеса</span>
              <span>Работа в RWB</span>
            </div>
            <span className="bg-white/20 px-2 py-0.5 rounded-full font-semibold">
              AMD
            </span>
          </div>

          {/* Հիմնական տող */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPage('home')}
                className="text-3xl font-extrabold tracking-tight cursor-pointer"
              >
                wildberries
              </button>
              <button className="w-10 h-10 rounded-xl border border-white/40 flex items-center justify-center text-xl hover:bg-white/10 cursor-pointer">
                ☰
              </button>
            </div>

            {/* Որոնման դաշտ */}
            <div className="flex-1 max-w-3xl">
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  if (page !== 'home') setPage('home')
                }}
                placeholder="Найти на Wildberries"
                className="w-full bg-white text-gray-900 placeholder-gray-400 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>

            {/* Աջ կոճակներ՝ Սրտիկ և Զամբյուղ */}
            <div className="flex items-center gap-4 text-xs font-medium">
              <button
                onClick={() => setPage('favorites')}
                className={`flex flex-col items-center relative px-2 py-1 rounded-xl transition cursor-pointer ${
                  page === 'favorites' ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <span className="text-xl">❤️</span>
                <span>Избранное</span>
                {favorites.length > 0 && (
                  <span className="absolute -top-1 right-1 bg-[#ff2b8a] text-white text-[10px] font-bold px-1.5 rounded-full">
                    {favorites.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setPage('cart')}
                className={`flex flex-col items-center relative px-2 py-1 rounded-xl transition cursor-pointer ${
                  page === 'cart' ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <span className="text-xl">🛒</span>
                <span>Корзина</span>
                {cartCount > 0 && (
                  <span className="absolute -top-1 right-0 bg-[#ff2b8a] text-white text-[10px] font-bold px-1.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Էջեր */}
      <main>
        {page === 'home' && <Wildberries />}
        {page === 'favorites' && <Srtik />}
        {page === 'cart' && <Zambyux />}
      </main>
    </div>
  )
}