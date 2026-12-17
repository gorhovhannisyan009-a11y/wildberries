import { useCartStore } from './useCartStore'

export default function Srtik() {
  const favorites = useCartStore((state) => state.favorites)
  const toggleFavorite = useCartStore((state) => state.toggleFavorite)
  const addToCart = useCartStore((state) => state.addToCart)
  const setPage = useCartStore((state) => state.setPage)

  return (
    <div className="max-w-[1440px] mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Избранное ({favorites.length})
        </h2>
        <button
          onClick={() => setPage('home')}
          className="text-sm font-semibold text-[#a73afd] hover:underline cursor-pointer"
        >
          ← Вернуться к покупкам
        </button>
      </div>

      {favorites.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center shadow-sm">
          <p className="text-5xl mb-3">🤍</p>
          <p className="text-gray-500 text-lg">
            В избранном пока пусто. Нажмите на сердечко у товара!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {favorites.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="relative bg-gray-100 rounded-2xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-cover"
                />
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
                  <button
                    onClick={() => toggleFavorite(item)}
                    className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-base cursor-pointer"
                  >
                    ❤️
                  </button>
                  <button
                    onClick={() => addToCart(item)}
                    className="w-8 h-8 rounded-full bg-[#a73afd] text-white shadow flex items-center justify-center text-sm cursor-pointer"
                  >
                    🛒
                  </button>
                </div>
              </div>

              <div className="pt-2.5 px-1">
                <span className="text-lg font-extrabold text-[#ff2b4a]">
                  {item.price.toLocaleString()} ֏
                </span>
                <p className="text-xs text-gray-700 truncate">
                  <span className="font-semibold">{item.brand}</span> / {item.name}
                </p>
                <button
                  onClick={() => addToCart(item)}
                  className="mt-2.5 w-full bg-[#a73afd] hover:bg-[#9124e8] text-white font-semibold text-sm py-2 rounded-xl cursor-pointer"
                >
                  🛒 В корзину
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}