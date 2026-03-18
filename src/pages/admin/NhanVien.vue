<template>
  <div class="container mt-5">

    <!-- TITLE -->
    <h2 class="fw-bold text-danger mb-4">
      <i class="bi bi-person-badge-fill"></i> Quản lý nhân viên
    </h2>

    <!-- FORM -->
    <div class="card shadow-sm p-4 mb-4">

      <div class="row">

        <!-- TÊN -->
        <div class="col-md-6 mb-3">
          <label class="form-label">Tên nhân viên</label>
          <input
            v-model="form.name"
            class="form-control"
            placeholder="Nhập tên nhân viên"
          >
        </div>

        <!-- CHỨC VỤ -->
        <div class="col-md-6 mb-3">
          <label class="form-label">Chức vụ</label>
          <input
            v-model="form.role"
            class="form-control"
            placeholder="Nhập chức vụ"
          >
        </div>

      </div>

      <!-- BUTTON -->
      <div>

        <button
          v-if="editMode"
          class="btn btn-warning me-2"
          @click="updateEmployee"
        >
          Cập nhật
        </button>

        <button
          v-else
          class="btn btn-success me-2"
          @click="addEmployee"
        >
          Thêm nhân viên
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
            <th>Tên nhân viên</th>
            <th>Chức vụ</th>
            <th width="180">Hành động</th>
          </tr>
        </thead>

        <tbody>

          <tr v-for="e in employees" :key="e.id">

            <td>{{ e.id }}</td>

            <td>{{ e.name }}</td>

            <td>{{ e.role }}</td>

            <td>

              <button
                class="btn btn-warning btn-sm me-2"
                @click="editEmployee(e)"
              >
                Sửa
              </button>

              <button
                class="btn btn-danger btn-sm"
                @click="deleteEmployee(e.id)"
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
      employees: [

        { id: 1, name: "Lê Văn C", role: "Quản lý" },

        { id: 2, name: "Phạm Văn D", role: "Nhân viên bán hàng" }

      ],

      form: {

        id: null,

        name: "",

        role: ""

      },

      editMode: false

    };

  },

  methods: {

    // CREATE
    addEmployee() {

      if (!this.form.name || !this.form.role) {

        alert("Vui lòng nhập đầy đủ");

        return;

      }

      this.employees.push({

        id: Date.now(),

        name: this.form.name,

        role: this.form.role

      });

      this.resetForm();

    },

    // EDIT
    editEmployee(employee) {

      this.form = { ...employee };

      this.editMode = true;

    },

    // UPDATE
    updateEmployee() {

      let index = this.employees.findIndex(
        e => e.id === this.form.id
      );

      this.employees[index] = { ...this.form };

      this.resetForm();

    },

    // DELETE
    deleteEmployee(id) {

      if (confirm("Xóa nhân viên?")) {

        this.employees = this.employees.filter(
          e => e.id !== id
        );

      }

    },

    // RESET
    resetForm() {

      this.form = {

        id: null,

        name: "",

        role: ""

      };

      this.editMode = false;

    }

  }

};
</script>