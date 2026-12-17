import { useCartStore } from './useCartStore'

export default function Zambyux() {
  const cart = useCartStore((state) => state.cart)
  const addToCart = useCartStore((state) => state.addToCart)
  const decreaseQty = useCartStore((state) => state.decreaseQty)
  const removeFromCart = useCartStore((state) => state.removeFromCart)
  const clearCart = useCartStore((state) => state.clearCart)
  const setPage = useCartStore((state) => state.setPage)

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const count = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Корзина ({count})
        </h2>
        <div className="flex items-center gap-4">
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm text-red-500 hover:underline cursor-pointer"
            >
              Очистить корзину
            </button>
          )}
          <button
            onClick={() => setPage('home')}
            className="text-sm font-semibold text-[#a73afd] hover:underline cursor-pointer"
          >
            ← Вернуться к покупкам
          </button>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center shadow-sm">
          <p className="text-5xl mb-3">🛒</p>
          <p className="text-gray-500 text-lg">
            Ваша корзина пуста. Добавьте товары из каталога!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover rounded-xl"
                />
                <div>
                  <p className="font-bold text-gray-900">{item.brand}</p>
                  <p className="text-sm text-gray-600">{item.name}</p>
                  <p className="text-[#ff2b4a] font-extrabold mt-1">
                    {item.price.toLocaleString()} ֏
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center bg-gray-100 rounded-xl">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1.5 font-bold text-lg cursor-pointer"
                  >
                    −
                  </button>
                  <span className="px-2 font-semibold">{item.qty}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="px-3 py-1.5 font-bold text-lg cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-sm text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}

          <div className="bg-white rounded-2xl shadow-sm p-6 flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Итого к оплате:</p>
              <p className="text-2xl font-extrabold text-gray-900">
                {total.toLocaleString()} ֏
              </p>
            </div>
            <button className="bg-[#a73afd] hover:bg-[#9124e8] text-white font-bold px-8 py-3 rounded-2xl cursor-pointer">
              Заказать
            </button>
          </div>
        </div>
      )}
    </div>
  )
}