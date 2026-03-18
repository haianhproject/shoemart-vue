import { createRouter, createWebHashHistory } from 'vue-router'
import SanPham from '../pages/admin/SanPham.vue'
import HoaDon from '../pages/admin/HoaDon.vue'
import KhachHang from '../pages/admin/KhachHang.vue'
import NhanVien from '../pages/admin/NhanVien.vue'
import BanHang from '../pages/admin/BanHang.vue'
import ProductDetail from '../pages/ProductDetail.vue'

import Home from '../pages/Home.vue'
import GioHang from '../pages/GioHang.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/giohang', component: GioHang },
  { path: '/admin/sanpham', component: SanPham },
  { path: '/admin/hoadon', component: HoaDon },
  { path: '/admin/khachhang', component: KhachHang },
  { path: '/admin/nhanvien', component: NhanVien },
  { path: '/admin/banhang', component: BanHang },
  { path: '/product/:id', component: ProductDetail },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})
