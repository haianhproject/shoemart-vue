<template>
  <div class="container mt-5">
    <!-- ================= PRODUCT DETAIL ================= -->
    <div v-if="product" class="row g-5 align-items-start">
      <!-- IMAGE -->
      <div class="col-md-6 text-center">
        <img :src="product.img" class="detail-img shadow-sm" />

        <!-- Thumbnail demo -->
        <div class="d-flex justify-content-center gap-3 mt-3">
          <img :src="product.img" class="thumb" />
          <img :src="product.img" class="thumb" />
          <img :src="product.img" class="thumb" />
        </div>
      </div>

      <!-- INFO -->
      <div class="col-md-6">
        <h2 class="fw-bold">{{ product.name }}</h2>

        <!-- Rating -->
        <div class="mb-2">
          <i class="bi bi-star-fill text-warning"></i>
          <i class="bi bi-star-fill text-warning"></i>
          <i class="bi bi-star-fill text-warning"></i>
          <i class="bi bi-star-fill text-warning"></i>
          <i class="bi bi-star-half text-warning"></i>
          <span class="ms-2 text-muted">(128 đánh giá)</span>
        </div>

        <!-- Price -->
        <p class="text-danger fs-2 fw-bold">
          {{ product.price.toLocaleString() }}đ
        </p>

        <!-- Description -->
        <p class="text-muted">
          {{ product.desc }}
        </p>

        <!-- Brand + Stock -->
        <div class="row mb-3">
          <div class="col-6">
            <p><strong>Thương hiệu:</strong> {{ product.brand }}</p>
          </div>
          <div class="col-6">
            <p>
              <strong>Tình trạng:</strong>
              <span class="badge bg-success">Còn hàng</span>
            </p>
          </div>
        </div>

        <!-- Size Selection -->
        <div class="mb-4">
          <h6 class="fw-bold">Chọn size:</h6>
          <div class="d-flex gap-2 flex-wrap">
            <button
              v-for="s in sizes"
              :key="s"
              class="btn btn-outline-dark btn-sm rounded-pill px-3"
              :class="{ activeSize: selectedSize === s }"
              @click="selectedSize = s"
            >
              {{ s }}
            </button>
          </div>
        </div>

        <!-- Shop Address -->
        <div class="mb-4">
          <h6 class="fw-bold">📍 Địa chỉ shop:</h6>
          <p>{{ shopAddress }}</p>
        </div>

        <!-- Buttons -->
        <div class="d-flex gap-3 mt-4 flex-wrap">
          <button class="btn btn-dark rounded-pill px-4" @click="addToCart">
            <i class="bi bi-cart-plus"></i> Thêm vào giỏ
          </button>

          <button class="btn btn-danger rounded-pill px-4" @click="buyNow">
            <i class="bi bi-bag-check"></i> Mua ngay
          </button>
        </div>

        <!-- Policies -->
        <div class="policy-box mt-4">
          <p>
            <i class="bi bi-truck"></i> Free ship đơn từ 500K
          </p>
          <p>
            <i class="bi bi-arrow-repeat"></i> Đổi trả miễn phí trong 7 ngày
          </p>
          <p>
            <i class="bi bi-shield-check"></i> Cam kết chính hãng 100%
          </p>
        </div>
      </div>
    </div>

    <!-- ================= RELATED PRODUCTS ================= -->
    <div v-if="related.length > 0" class="mt-5">
      <h4 class="fw-bold mb-4">🔥 Sản phẩm liên quan</h4>

      <div class="row">
        <div
          class="col-lg-3 col-md-4 col-sm-6 col-6 mb-4"
          v-for="r in related"
          :key="r.id"
        >
          <div class="card border-0 shadow-sm rounded-4 h-100">
            <img :src="r.img" class="card-img-top p-3 related-img" />

            <div class="card-body">
              <h6 class="fw-bold">{{ r.name }}</h6>
              <p class="text-danger fw-bold mb-2">
                {{ r.price.toLocaleString() }}đ
              </p>

              <router-link
                :to="`/product/${r.id}`"
                class="btn btn-outline-dark btn-sm w-100 rounded-pill"
              >
                Xem chi tiết
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-5"></div>
  </div>
</template>

<script>
import { cartStore } from "../store/cartStore";

export default {
  data() {
    return {
      product: null,

      shopAddress: "123 Nguyễn Văn A, Quận 1, TP.HCM",

      sizes: [38, 39, 40, 41, 42, 43],
      selectedSize: 40,

      // Fix cứng list demo
      products: [
        {
          id: 1,
          name: "Nike Air Jordan 1 Low Panda",
          price: 2790000,
          brand: "Nike",
          desc: "Mẫu giày sneaker chính hãng, phù hợp đi chơi, đi học, phong cách streetwear.",
          img: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
        },
        {
          id: 2,
          name: "Adidas Yeezy Boost 350",
          price: 3190000,
          brand: "Adidas",
          desc: "Thiết kế độc đáo, form đẹp, cực kỳ thoải mái khi mang.",
          img: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg",
        },
        {
          id: 3,
          name: "MLB Chunky Liner",
          price: 2190000,
          brand: "MLB",
          desc: "Dòng chunky sneaker hot trend, phù hợp phối đồ năng động.",
          img: "https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg",
        },
        {
          id: 4,
          name: "Nike Air Force 1 White",
          price: 2590000,
          brand: "Nike",
          desc: "Mẫu giày quốc dân, dễ phối đồ, phù hợp mọi outfit.",
          img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg",
        },
      ],
    };
  },

  computed: {
    // ✅ FIX lỗi null product
    related() {
      if (!this.product) return [];
      return this.products.filter((p) => p.id !== this.product.id);
    },
  },

  mounted() {
    let id = Number(this.$route.params.id);

    this.product = this.products.find((p) => p.id === id);

    // ✅ Nếu id sai → quay về Home
    if (!this.product) {
      alert("Không tìm thấy sản phẩm!");
      this.$router.push("/");
    }
  },

  methods: {
    addToCart() {
      cartStore.add(this.product);
      alert("Đã thêm vào giỏ hàng!");
    },

    buyNow() {
      cartStore.add(this.product);
      this.$router.push("/giohang");
    },
  },
};
</script>

<style>
.detail-img {
  width: 100%;
  max-width: 430px;
  border-radius: 25px;
}

.thumb {
  width: 70px;
  border-radius: 12px;
  border: 1px solid #ddd;
}

.activeSize {
  background: black !important;
  color: white !important;
}

.policy-box {
  border: 1px solid #eee;
  padding: 15px;
  border-radius: 15px;
  background: #fafafa;
}

.related-img {
  height: 170px;
  object-fit: cover;
}
</style>
