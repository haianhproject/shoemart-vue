<template>
  <div>
    <!-- ================= TOPBAR ================= -->
    <div class="topbar text-white py-2 d-none d-md-block">
      <div class="container d-flex justify-content-between">
        <span><i class="bi bi-telephone-fill"></i> Hotline: 0909 999 998</span>
        <span><i class="bi bi-truck"></i> Free ship đơn từ 500K</span>
      </div>
    </div>

    <!-- ================= NAVBAR FULL ================= -->
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div class="container">
        <!-- Logo -->
        <router-link class="navbar-brand fw-bold fs-3 text-danger" to="/"> ShoeMart </router-link>

        <!-- Toggle Mobile -->
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Navbar Content -->
        <div class="collapse navbar-collapse" id="mainNav">
          <!-- Menu -->
          <ul class="navbar-nav mx-auto fw-semibold">
            <li class="nav-item">
              <router-link class="nav-link active" to="/">Trang chủ</router-link>
            </li>
            <li class="nav-item"><a class="nav-link" href="#">Nike</a></li>
            <li class="nav-item"><a class="nav-link" href="#">Adidas</a></li>
            <li class="nav-item"><a class="nav-link" href="#">MLB</a></li>
          </ul>

          <!-- Search -->
          <form class="d-flex me-lg-3 my-2 my-lg-0 search-box">
            <input class="form-control" type="search" placeholder="Tìm sản phẩm..." />
            <button class="btn btn-dark">
              <i class="bi bi-search"></i>
            </button>
          </form>

          <!-- ICONS -->
          <div class="d-flex align-items-center gap-3">
            <!-- Cart -->
            <router-link class="icon-btn position-relative" to="/giohang">
              <i class="bi bi-cart3"></i>
              <span class="cart-badge">{{ cartStore.count() }}</span>
            </router-link>

            <!-- User Dropdown -->
            <div class="dropdown">
              <button class="icon-btn dropdown-toggle" data-bs-toggle="dropdown">
                <i class="bi bi-person-circle"></i>
              </button>

              <ul class="dropdown-menu dropdown-menu-end shadow">
                <li v-if="!isAdmin">
                  <button class="dropdown-item" @click="switchToAdmin">
                    <i class="bi bi-shield-lock-fill"></i>
                    Đổi sang Admin
                  </button>
                </li>

                <li v-else>
                  <button class="dropdown-item" @click="switchToCustomer">
                    <i class="bi bi-person-fill"></i>
                    Đổi sang Khách hàng
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- ================= ADMIN NAV ================= -->
    <div v-if="isAdmin" class="admin-nav bg-dark text-white py-3 shadow-sm">
      <div class="container">
        <div class="d-flex justify-content-center align-items-center gap-4 flex-wrap text-center">
          <!-- Quản lý sản phẩm -->
          <router-link to="/admin/sanpham" class="admin-link">
            <i class="bi bi-box-seam me-2"></i>
            Quản lý sản phẩm
          </router-link>

          <!-- Quản lý hóa đơn -->
          <router-link to="/admin/hoadon" class="admin-link">
            <i class="bi bi-receipt me-2"></i>
            Quản lý hóa đơn
          </router-link>

          <!-- Quản lý khách hàng -->
          <router-link to="/admin/khachhang" class="admin-link">
            <i class="bi bi-people-fill me-2"></i>
            Quản lý khách hàng
          </router-link>

          <!-- Quản lý nhân viên -->
          <router-link to="/admin/nhanvien" class="admin-link">
            <i class="bi bi-person-badge-fill me-2"></i>
            Quản lý nhân viên
          </router-link>

          <!-- Bán hàng -->
          <router-link to="/admin/banhang" class="admin-link">
            <i class="bi bi-cart-check-fill me-2"></i>
            Bán hàng
          </router-link>
        </div>
      </div>
    </div>

    <!-- NỘI DUNG -->
    <router-view />

    <!-- FOOTER -->
    <footer class="footer text-white text-center py-4 mt-5">
      © 2026 ShoeMart - Assignment VueJS Bootstrap
    </footer>
  </div>
</template>

<style>
.icon-btn {
  width: 45px;
  height: 45px;
  border: 1px solid #ddd;
  border-radius: 50%;
  background: white;
  font-size: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-decoration: none;
  color: black;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background: red;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 50%;
}

.footer {
  background: #111;
}
.topbar {
  background: #111;
  font-size: 14px;
}

.admin-link {
  color: white;
  text-decoration: none;
  font-weight: 500;
}
.admin-link:hover {
  color: #dc3545;
}
</style>
<script>
import { cartStore } from './store/cartStore'

export default {
  data() {
    return {
      isAdmin: false,
      cartStore,
    }
  },

  methods: {
    switchToAdmin() {
      this.isAdmin = true
    },

    switchToCustomer() {
      this.isAdmin = false
    },
  },
}
</script>
