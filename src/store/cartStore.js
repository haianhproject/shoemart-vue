import { reactive } from 'vue'

export const cartStore = reactive({
  items: JSON.parse(localStorage.getItem('cart')) || [],

  add(product) {
    let item = this.items.find((c) => c.id === product.id)

    if (item) item.qty++
    else this.items.push({ ...product, qty: 1 })

    this.save()
  },

  save() {
    localStorage.setItem('cart', JSON.stringify(this.items))
  },

  count() {
    return this.items.reduce((t, c) => t + c.qty, 0)
  },
})
