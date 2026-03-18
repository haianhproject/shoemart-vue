<template>
  <div class="container mt-5">

    <!-- TITLE -->
    <h2 class="fw-bold text-danger mb-4">
      <i class="bi bi-cart3"></i> Giỏ hàng của bạn
    </h2>

    <!-- EMPTY -->
    <div v-if="cart.length === 0" class="alert alert-warning">
      Giỏ hàng trống!
    </div>

    <!-- CART TABLE -->
    <div v-else>

      <div class="table-responsive">

        <table class="table align-middle table-hover">

          <thead class="table-dark">
            <tr>
              <th>Sản phẩm</th>
              <th>Giá</th>
              <th width="150">Số lượng</th>
              <th>Tạm tính</th>
              <th width="100">Xóa</th>
            </tr>
          </thead>

          <tbody>

            <tr v-for="c in cart" :key="c.id">

              <td>
                <img
                  :src="c.img"
                  width="60"
                  class="rounded me-2 border"
                >
                {{ c.name }}
              </td>

              <td class="text-danger fw-bold">
                {{ c.price.toLocaleString() }}đ
              </td>

              <td>

                <input
                  type="number"
                  min="1"
                  class="form-control"
                  v-model.number="c.qty"
                  @change="updateCart"
                >

              </td>

              <td class="fw-bold">
                {{ (c.price * c.qty).toLocaleString() }}đ
              </td>

              <td>

                <button
                  class="btn btn-danger btn-sm"
                  @click="removeItem(c.id)"
                >
                  <i class="bi bi-trash"></i>
                </button>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

      <!-- TOTAL -->
      <div class="d-flex justify-content-between align-items-center mt-4 flex-wrap gap-3">

        <h4 class="fw-bold">
          Tổng tiền:
          <span class="text-danger">
            {{ totalPrice.toLocaleString() }}đ
          </span>
        </h4>

        <!-- BUTTON GROUP -->
        <div class="d-flex gap-2 flex-wrap">

          <!-- CONTINUE SHOPPING -->
          <router-link
            to="/"
            class="btn btn-outline-dark rounded-pill px-4"
          >
            <i class="bi bi-arrow-left"></i>
            Tiếp tục mua
          </router-link>

          <!-- CLEAR CART -->
          <button
            class="btn btn-outline-danger rounded-pill px-4"
            @click="clearCart"
          >
            <i class="bi bi-trash"></i>
            Xóa tất cả
          </button>

          <!-- CHECKOUT / BAN HANG -->
          <router-link
            to="/admin/banhang"
            class="btn btn-danger rounded-pill px-4"
          >
            <i class="bi bi-cash-coin"></i>
            Bán hàng / Thanh toán
          </router-link>

        </div>

      </div>

    </div>

  </div>
</template>

<script>
export default {

  data() {

    return {

      cart: []

    };

  },

  computed: {

    totalPrice() {

      return this.cart.reduce(
        (total, item) => total + item.price * item.qty,
        0
      );

    }

  },

  mounted() {

    this.loadCart();

  },

  methods: {

    loadCart() {

      this.cart = JSON.parse(localStorage.getItem("cart")) || [];

    },

    updateCart() {

      localStorage.setItem("cart", JSON.stringify(this.cart));

    },

    removeItem(id) {

      if (!confirm("Xóa sản phẩm này?")) return;

      this.cart = this.cart.filter(item => item.id !== id);

      this.updateCart();

    },

    clearCart() {

      if (!confirm("Xóa toàn bộ giỏ hàng?")) return;

      this.cart = [];

      this.updateCart();

    }

  }

};
</script>