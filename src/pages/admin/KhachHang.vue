<template>
  <div class="container mt-5">
    <h2 class="fw-bold text-danger">
      <i class="bi bi-people-fill"></i> Quản lý khách hàng
    </h2>

    <ul class="list-group mt-4">
      <li class="list-group-item" v-for="c in customers" :key="c.id">
        {{ c.name }} - {{ c.phone }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      customers: [
        { id: 1, name: "Nguyễn Văn A", phone: "0909123456" },
        { id: 2, name: "Trần Thị B", phone: "0987654321" },
      ],
    };
  },
};
</script>
