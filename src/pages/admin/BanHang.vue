<template>
  <div class="container mt-5">
    <h2 class="fw-bold text-danger mb-4">
      <i class="bi bi-cart-check-fill"></i> Bán hàng tại quầy
    </h2>

    <div class="row">
      <!-- PRODUCT LIST -->
      <div class="col-md-7">
        <h5 class="fw-bold mb-3">Danh sách sản phẩm</h5>

        <div class="row">
          <div class="col-md-6 mb-3" v-for="p in products" :key="p.id">
            <div class="card shadow-sm border-0 rounded-4 p-3">
              <h6 class="fw-bold">{{ p.name }}</h6>
              <p class="text-danger fw-bold mb-2">
                {{ p.price.toLocaleString() }}đ
              </p>

              <button
                class="btn btn-dark btn-sm rounded-pill w-100"
                @click="addToOrder(p)"
              >
                <i class="bi bi-plus-circle"></i> Thêm vào đơn
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ORDER CART -->
      <div class="col-md-5">
        <h5 class="fw-bold mb-3">Đơn hàng hiện tại</h5>

        <div v-if="cart.length === 0" class="alert alert-warning">
          Chưa có sản phẩm nào trong đơn.
        </div>

        <ul v-else class="list-group mb-3">
          <li
            class="list-group-item d-flex justify-content-between align-items-center"
            v-for="c in cart"
            :key="c.id"
          >
            <div>
              <strong>{{ c.name }}</strong>
              <br />
              <small>{{ c.price.toLocaleString() }}đ</small>
            </div>

            <div class="d-flex align-items-center gap-2">
              <button class="btn btn-sm btn-outline-dark" @click="decreaseQty(c)">-</button>
              <span>{{ c.qty }}</span>
              <button class="btn btn-sm btn-outline-dark" @click="increaseQty(c)">+</button>
            </div>
          </li>
        </ul>

        <!-- Voucher -->
        <div class="mb-3">
          <label class="fw-bold">Voucher giảm giá</label>
          <select class="form-select" v-model="voucher">
            <option value="">-- Không áp dụng --</option>
            <option value="10">SALE10 (-10%)</option>
            <option value="20">SALE20 (-20%)</option>
          </select>
        </div>

        <!-- Total -->
        <h5>
          Tổng tiền:
          <span class="text-danger fw-bold">
            {{ finalTotal.toLocaleString() }}đ
          </span>
        </h5>

        <!-- Checkout -->
        <button
          class="btn btn-danger w-100 rounded-pill mt-3"
          @click="checkout"
          :disabled="cart.length === 0"
        >
          <i class="bi bi-cash-coin"></i> Thanh toán & Tạo hóa đơn
        </button>
      </div>
    </div>

    <!-- RECENT ORDERS -->
    <div class="mt-5">
      <h4 class="fw-bold">📌 Hóa đơn vừa tạo</h4>

      <table class="table table-hover mt-3">
        <thead class="table-dark">
          <tr>
            <th>Mã đơn</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="o in orders" :key="o.id">
            <td>#{{ o.id }}</td>
            <td>{{ o.total.toLocaleString() }}đ</td>
            <td>
              <span class="badge bg-warning">{{ o.status }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script>
export default {

  data() {
    return {

      products: [
        { id: 1, name: "Nike Jordan 1", price: 2790000 },
        { id: 2, name: "Adidas Yeezy Boost", price: 3190000 },
        { id: 3, name: "Nike Air Force 1", price: 2590000 },
        { id: 4, name: "MLB Chunky Liner", price: 2190000 },
      ],

      cart: [],
      voucher: "",
      orders: []

    };
  },

  computed: {

    totalPrice() {
      return this.cart.reduce((t, c) => t + c.price * c.qty, 0);
    },

    finalTotal() {
      if (!this.voucher) return this.totalPrice;
      return this.totalPrice - (this.totalPrice * this.voucher / 100);
    }

  },

  mounted() {
    this.loadOrders();
  },

  methods: {

    loadOrders() {
      this.orders = JSON.parse(localStorage.getItem("orders")) || [];
    },

    saveOrders() {
      localStorage.setItem("orders", JSON.stringify(this.orders));
    },

    addToOrder(product) {

      let item = this.cart.find(c => c.id === product.id);

      if (item) item.qty++;
      else this.cart.push({ ...product, qty: 1 });

    },

    increaseQty(item) {
      item.qty++;
    },

    decreaseQty(item) {

      item.qty--;

      if (item.qty <= 0)
        this.cart = this.cart.filter(c => c.id !== item.id);

    },

    checkout() {

      let newOrder = {

        id: Date.now(),

        customer: "Khách lẻ",

        items: this.cart,

        total: this.finalTotal,

        status: "Chờ thanh toán",

        date: new Date().toLocaleString()

      };

      this.orders.unshift(newOrder);

      this.saveOrders();

      alert("✅ Thanh toán thành công!");

      this.cart = [];
      this.voucher = "";

    }

  }

};
</script>