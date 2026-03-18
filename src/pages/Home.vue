<template>
  <div>
    <!-- ================= HERO SLIDER ================= -->
    <div id="heroBanner" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-inner">
        <!-- Slide 1 -->
        <div class="carousel-item active">
          <div class="hero-section hero1 d-flex align-items-center">
            <div class="container text-white">
              <h1 class="fw-bold display-4">Nike Jordan Collection</h1>
              <p class="lead">Giảm giá đến 40% hôm nay</p>
              <button class="btn btn-danger btn-lg rounded-pill px-5">Mua ngay</button>
            </div>
          </div>
        </div>

        <!-- Slide 2 -->
        <div class="carousel-item">
          <div class="hero-section hero2 d-flex align-items-center">
            <div class="container text-white">
              <h1 class="fw-bold display-4">Adidas Yeezy New Drop</h1>
              <p class="lead">Full size - Chính hãng</p>
              <button class="btn btn-light btn-lg rounded-pill px-5">Xem ngay</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <button
        class="carousel-control-prev"
        type="button"
        data-bs-target="#heroBanner"
        data-bs-slide="prev"
      >
        <span class="carousel-control-prev-icon"></span>
      </button>

      <button
        class="carousel-control-next"
        type="button"
        data-bs-target="#heroBanner"
        data-bs-slide="next"
      >
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>

    <!-- ================= PRODUCTS SALE ================= -->
    <div class="container mt-5">
      <h3 class="fw-bold text-danger mb-4">
        <i class="bi bi-lightning-charge-fill"></i> Sản phẩm khuyến mãi
      </h3>

      <div class="row">
        <div class="col-lg-3 col-md-4 col-sm-6 mb-4" v-for="p in products" :key="p.id">
          <div class="card product-card border-0 shadow-sm h-100">
            <span class="badge bg-danger sale-badge">-{{ p.sale }}%</span>

            <router-link :to="`/product/${p.id}`">
              <img :src="p.img" class="card-img-top p-3 product-img" />
            </router-link>

            <div class="card-body">
              <router-link :to="`/product/${p.id}`" class="text-decoration-none text-dark">
                <h6 class="fw-bold">{{ p.name }}</h6>
              </router-link>

              <p class="fw-bold text-danger fs-5">{{ p.price.toLocaleString() }}đ</p>

              <!-- Add to Cart -->
              <button class="btn btn-dark w-100 rounded-pill" @click="addToCart(p)">
                <i class="bi bi-cart-plus"></i> Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ================= PROMO BANNER ================= -->
    <div class="container mt-5">
      <div class="promo-banner shadow-lg text-white text-center">
        <h2 class="fw-bold">🔥 Flash Sale Cuối Tuần</h2>
        <p>Giảm thêm 10% cho đơn hàng đầu tiên</p>
        <button class="btn btn-light rounded-pill px-4">
          Xem ưu đãi <i class="bi bi-arrow-right"></i>
        </button>
      </div>
    </div>

    <!-- ================= BEST SELLER ================= -->
    <div class="container mt-5">
      <h3 class="fw-bold mb-4 text-center">⭐ Bán chạy nhất</h3>

      <div class="row">
        <div class="col-md-4 mb-4" v-for="b in bestSeller" :key="b.id">
          <div class="best-card d-flex align-items-center shadow-sm">
            <img :src="b.img" />
            <div class="ms-3">
              <h6 class="fw-bold">{{ b.name }}</h6>
              <p class="text-danger fw-bold mb-0">{{ b.price.toLocaleString() }}đ</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="mb-5"></div>
  </div>
</template>

<script>
import { cartStore } from '../store/cartStore'

export default {
  data() {
    return {
      products: [
        {
          id: 1,
          name: 'Nike Air Jordan 1 Low Panda',
          price: 2790000,
          sale: 38,
          img: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
        },
        {
          id: 2,
          name: 'Adidas Yeezy Boost 350',
          price: 3190000,
          sale: 25,
          img: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg',
        },
        {
          id: 3,
          name: 'MLB Chunky Liner',
          price: 2190000,
          sale: 18,
          img: 'https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg',
        },
        {
          id: 4,
          name: 'Nike Air Force 1 White',
          price: 2590000,
          sale: 15,
          img: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg',
        },
      ],

      bestSeller: [
        {
          id: 1,
          name: 'Nike Dunk Low Grey',
          price: 2890000,
          img: 'https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg',
        },
        {
          id: 2,
          name: 'Jordan 1 Retro High',
          price: 3990000,
          img: 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg',
        },
        {
          id: 3,
          name: 'Adidas Superstar',
          price: 2590000,
          img: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg',
        },
      ],
    }
  },

  methods: {
    addToCart(product) {
      cartStore.add(product)
      alert('Đã thêm vào giỏ hàng!')
    },
  },
}
</script>

<style>
/* Hero */
.hero-section {
  height: 520px;
  background-size: cover;
  background-position: center;
}

.hero1 {
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)),
    url('https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg') center/cover no-repeat;
}

.hero2 {
  background:
    linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.7)),
    url('https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg') center/cover no-repeat;
}

/* Product */
.product-img {
  height: 220px;
  object-fit: cover;
}

.product-card {
  border-radius: 20px;
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-8px);
}

.sale-badge {
  position: absolute;
  top: 15px;
  left: 15px;
}

/* Promo */
.promo-banner {
  border-radius: 20px;
  padding: 50px;
  background: linear-gradient(to right, #dc3545, #111);
}

/* Best seller */
.best-card {
  border-radius: 15px;
  background: white;
  padding: 15px;
}

.best-card img {
  width: 90px;
  border-radius: 12px;
}
</style>
