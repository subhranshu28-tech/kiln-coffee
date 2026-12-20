export type CartItem = {
  id: string
  name: string
  detail: string
  price: number
  image: string
  qty: number
}

export type NewCartItem = Omit<CartItem, 'qty'>
