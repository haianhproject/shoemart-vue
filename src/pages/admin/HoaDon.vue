<template>
  <div class="container mt-5">

    <h2 class="fw-bold text-danger">
      <i class="bi bi-receipt"></i> Quản lý hóa đơn
    </h2>

    <table class="table mt-4">

      <thead class="table-dark">
        <tr>
          <th>Mã đơn</th>
          <th>Khách hàng</th>
          <th>Tổng tiền</th>
          <th>Trạng thái</th>
          <th>Hành động</th>
        </tr>
      </thead>

      <tbody>

        <tr v-for="o in orders" :key="o.id">

          <td>#{{ o.id }}</td>

          <td>{{ o.customer }}</td>

          <td>{{ o.total.toLocaleString() }}đ</td>

          <!-- STATUS -->
          <td>
            <span
              class="badge"
              :class="{
                'bg-warning': o.status === 'Chờ thanh toán',
                'bg-danger': o.status === 'Đã hủy',
                'bg-success': o.status === 'Đã thanh toán'
              }"
            >
              {{ o.status }}
            </span>
          </td>

          <!-- ACTION -->
          <td>

            <button
              v-if="o.status === 'Chờ thanh toán'"
              class="btn btn-danger btn-sm"
              @click="cancelOrder(o.id)"
            >
              Hủy đơn
            </button>

            <span v-else class="text-muted">
              Không khả dụng
            </span>

          </td>

        </tr>

      </tbody>

    </table>

  </div>
</template>

<script>
export default {

  data() {
    return {
      orders: []
    };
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

    cancelOrder(id) {

      let order = this.orders.find(o => o.id === id);

      if (!order) return;

      if (!confirm("Bạn có chắc muốn hủy đơn này?")) return;

      order.status = "Đã hủy";

      this.saveOrders();

    }

  }

};
</script>