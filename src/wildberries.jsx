import { useCartStore } from './useCartStore'

const PRODUCTS = [
  {
    id: 1,
    brand: 'VICHY',
    name: 'Ампулы для волос Derco...',
    price: 17030,
    oldPrice: 37300,
    discount: '-54%',
    rating: '4,8',
    reviews: '467 оценок',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400',
  },
  {
    id: 2,
    brand: 'LeMedSmi',
    name: 'Медицинский костюм',
    price: 7360,
    oldPrice: 34730,
    discount: '-78%',
    rating: '4,8',
    reviews: '15 682 оценки',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400',
  },
  {
    id: 3,
    brand: "RED-N-ROCK'S",
    name: 'Брюки спортивные',
    price: 9960,
    oldPrice: 18830,
    discount: '-47%',
    rating: '4,9',
    reviews: '691 оценка',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400',
  },
  {
    id: 4,
    brand: 'TOONTEX',
    name: 'Спортивный костюм',
    price: 14850,
    oldPrice: 51110,
    discount: '-70%',
    rating: '4,8',
    reviews: '467 оценок',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400',
  },
  {
    id: 5,
    brand: 'Velora Decor',
    name: 'Шторы блэкаут в ...',
    price: 9020,
    oldPrice: 46100,
    discount: '-80%',
    rating: '4,8',
    reviews: '628 оценок',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400',
  },
  {
    id: 6,
    brand: 'Vimala',
    name: 'Обои флизелиновые ме...',
    price: 3940,
    oldPrice: 14900,
    discount: '-73%',
    rating: '4,8',
    reviews: '2 732 оценки',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=400',
  },
  {
    id: 7,
    brand: 'Shuzzi',
    name: 'Ботинки зимние теплые',
    price: 11490,
    oldPrice: 26420,
    discount: '-56%',
    rating: '4,9',
    reviews: '913 оценок',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  },
  {
    id: 8,
    brand: 'Друг Кузя',
    name: 'Интерактивная энцикл...',
    price: 16710,
    oldPrice: 24380,
    discount: '-31%',
    rating: '4,9',
    reviews: '1 077 оценок',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
  },
  {
    id: 9,
    brand: 'Stark Cotton',
    name: 'Футболка хлопок н...',
    price: 4660,
    oldPrice: 28520,
    discount: '-83%',
    rating: '4,9',
    reviews: '56 736 оценок',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
  },
  {
    id: 10,
    brand: 'Sisbro',
    name: 'Молокоотсос электриче...',
    price: 11250,
    oldPrice: 21670,
    discount: '-48%',
    rating: '4,9',
    reviews: '43 564 оценки',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400',
  },
  {
    id: 11,
    brand: 'LEO FACTORY',
    name: 'Вольер для собак...',
    price: 6130,
    oldPrice: 25190,
    discount: '-75%',
    rating: '4,8',
    reviews: '21 903 оценки',
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400',
  },
  {
    id: 12,
    brand: 'superdots',
    name: 'Точечные маркеры Три ...',
    price: 9200,
    oldPrice: 16380,
    discount: '-43%',
    rating: '5,0',
    reviews: '1 175 оценок',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
  },
]

export default function Wildberries() {
  const favorites = useCartStore((state) => state.favorites)
  const cart = useCartStore((state) => state.cart)
  const search = useCartStore((state) => state.search)
  const toggleFavorite = useCartStore((state) => state.toggleFavorite)
  const addToCart = useCartStore((state) => state.addToCart)

  const filtered = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="max-w-[1440px] mx-auto px-4 py-4">
      {/* Բարակ գովազդային ժապավեն */}
      <div className="w-full rounded-full bg-gradient-to-r from-[#ff00aa] via-[#c411ff] to-[#6a11ff] text-white text-center py-1.5 px-4 text-sm font-bold mb-3 flex items-center justify-center gap-3 shadow-sm">
        <span>доставка от 1 дня с местного склада</span>
        <span className="bg-[#d7ff00] text-black text-xs px-2 py-0.5 rounded-full -rotate-3 font-extrabold">
          выгодно
        </span>
      </div>

      {/* Մեծ բաններ */}
      <div className="w-full h-56 sm:h-64 rounded-3xl bg-gradient-to-r from-[#ff009d] via-[#b711ff] to-[#5d17eb] text-white flex flex-col items-center justify-center text-center relative overflow-hidden mb-6 shadow-md">
        <h2 className="text-3xl sm:text-5xl font-black leading-tight drop-shadow">
          доставка от 1 дня
          <br />с местного склада
        </h2>
        <span className="mt-2 bg-[#d7ff00] text-black text-lg sm:text-xl px-4 py-1 rounded-xl -rotate-3 font-black shadow">
          выгодно
        </span>
      </div>

      {/* Ապրանքների ցանկ (6 սյունակ) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filtered.map((product) => {
          const isFav = favorites.some((item) => item.id === product.id)
          const inCart = cart.some((item) => item.id === product.id)

          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              {/* Նկար + badge-եր + սրտիկ/զամբյուղ */}
              <div className="relative bg-gray-100 rounded-2xl overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-60 object-cover group-hover:scale-105 transition duration-300"
                />

                {/* Վերևի աջ անկյունում՝ Սրտիկ և կողքը Զամբյուղ */}
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
                  <button
                    onClick={() => toggleFavorite(product)}
                    title={isFav ? 'Հանել հավանածներից' : 'Ավելացնել սրտիկում'}
                    className="w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-base transition cursor-pointer"
                  >
                    {isFav ? '❤️' : '🤍'}
                  </button>

                  <button
                    onClick={() => addToCart(product)}
                    title="Ավելացնել զամբյուղ"
                    className={`w-8 h-8 rounded-full shadow flex items-center justify-center text-sm transition cursor-pointer ${
                      inCart
                        ? 'bg-[#a73afd] text-white'
                        : 'bg-white/90 hover:bg-white'
                    }`}
                  >
                    🛒
                  </button>
                </div>

                {/* Ներքևի ձախ անկյունի զեղչի նշաններ */}
                <div className="absolute bottom-2 left-2 flex flex-col items-start gap-1">
                  <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {product.discount}
                  </span>
                  <span className="bg-white text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                    👍 ХОРОШАЯ ЦЕНА
                  </span>
                  <span className="bg-[#ff2b8a] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    РАСПРОДАЖА
                  </span>
                </div>
              </div>

              {/* Տվյալներ */}
              <div className="pt-2.5 px-1 pb-1 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-[#ff2b4a]">
                      {product.price.toLocaleString()} ֏
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      {product.oldPrice.toLocaleString()} ֏
                    </span>
                  </div>

                  <p className="text-xs text-gray-700 truncate mt-0.5">
                    <span className="font-semibold text-gray-900">
                      {product.brand}
                    </span>{' '}
                    / {product.name}
                  </p>

                  <div className="flex items-center gap-1 text-xs mt-1">
                    <span className="text-orange-400">★</span>
                    <span className="font-semibold text-gray-800">
                      {product.rating}
                    </span>
                    <span className="text-gray-400">· {product.reviews}</span>
                  </div>
                </div>

                {/* Մանուշակագույն «Завтра» կոճակ (նույնպես ավելացնում է զամբյուղ) */}
                <button
                  onClick={() => addToCart(product)}
                  className="mt-2.5 w-full bg-[#a73afd] hover:bg-[#9124e8] text-white font-semibold text-sm py-2 rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <span>🛒</span>
                  <span>{inCart ? 'В корзине' : 'Завтра'}</span>
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}