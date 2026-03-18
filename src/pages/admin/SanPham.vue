<template>
  <div class="container mt-5">

    <!-- TITLE -->
    <h2 class="fw-bold text-danger mb-4">
      <i class="bi bi-box-seam"></i> Quản lý sản phẩm
    </h2>

    <!-- FORM -->
    <div class="card shadow-sm p-4 mb-4">

      <div class="row">

        <div class="col-md-6 mb-3">
          <label class="form-label">Tên sản phẩm</label>
          <input
            v-model="form.name"
            class="form-control"
            placeholder="Nhập tên sản phẩm"
          >
        </div>

        <div class="col-md-6 mb-3">
          <label class="form-label">Giá</label>
          <input
            v-model.number="form.price"
            type="number"
            class="form-control"
            placeholder="Nhập giá"
          >
        </div>

      </div>

      <div class="mt-2">

        <button
          v-if="editMode"
          class="btn btn-warning me-2"
          @click="updateProduct"
        >
          Cập nhật
        </button>

        <button
          v-else
          class="btn btn-success me-2"
          @click="addProduct"
        >
          Thêm sản phẩm
        </button>

        <button
          class="btn btn-secondary"
          @click="resetForm"
        >
          Làm mới
        </button>

      </div>

    </div>

    <!-- TABLE -->
    <div class="table-responsive">

      <table class="table table-hover">

        <thead class="table-dark">
          <tr>
            <th>ID</th>
            <th>Tên sản phẩm</th>
            <th>Giá</th>
            <th width="180">Hành động</th>
          </tr>
        </thead>

        <tbody>

          <tr v-for="p in products" :key="p.id">

            <td>{{ p.id }}</td>

            <td>{{ p.name }}</td>

            <td class="text-danger fw-bold">
              {{ formatPrice(p.price) }}
            </td>

            <td>

              <button
                class="btn btn-warning btn-sm me-2"
                @click="editProduct(p)"
              >
                Sửa
              </button>

              <button
                class="btn btn-danger btn-sm"
                @click="deleteProduct(p.id)"
              >
                Xóa
              </button>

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

      // danh sách fix cứng
      products: [

        { id: 1, name: "Nike Jordan 1", price: 2790000 },

        { id: 2, name: "Adidas Yeezy Boost", price: 3190000 }

      ],

      // form nhập
      form: {
        id: null,
        name: "",
        price: null
      },

      editMode: false

    };

  },

  methods: {

    formatPrice(price) {
      return price.toLocaleString() + "đ";
    },

    // CREATE
    addProduct() {

      if (!this.form.name || !this.form.price) {

        alert("Vui lòng nhập đầy đủ");

        return;

      }

      this.products.push({

        id: Date.now(),

        name: this.form.name,

        price: this.form.price

      });

      this.resetForm();

    },

    // EDIT
    editProduct(product) {

      this.form = { ...product };

      this.editMode = true;

    },

    // UPDATE
    updateProduct() {

      let index = this.products.findIndex(
        p => p.id === this.form.id
      );

      this.products[index] = { ...this.form };

      this.resetForm();

    },

    // DELETE
    deleteProduct(id) {

      if (confirm("Xóa sản phẩm?")) {

        this.products = this.products.filter(
          p => p.id !== id
        );

      }

    },

    // RESET
    resetForm() {

      this.form = {

        id: null,

        name: "",

        price: null

      };

      this.editMode = false;

    }

  }

};
</script>