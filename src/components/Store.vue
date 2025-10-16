<template>
  <div class="container">
    <!-- Phần hiển thị sản phẩm (7 phần) -->
    <section class="products">
      <div class="products-header">
        <h2>Sản phẩm ({{ filteredProducts.length }})</h2>
        <div class="sort">
          <label>
            Sắp xếp:
            <select v-model="sortBy">
              <option value="">Mặc định</option>
              <option value="price-asc">Giá: thấp → cao</option>
              <option value="price-desc">Giá: cao → thấp</option>
              <option value="name-asc">Tên A → Z</option>
            </select>
          </label>
        </div>
      </div>

      <div class="product-grid">
        <article v-for="p in filteredProducts" :key="p.id" class="product-card">
          <div class="thumb">
            <img :src="p.image" :alt="p.name" />
          </div>
          <div class="info">
            <h3 class="name">{{ p.name }}</h3>
            <p class="category">{{ p.category }}</p>
            <p class="price">{{ formatPrice(p.price) }}</p>
            <button class="btn">Thêm vào giỏ</button>
          </div>
        </article>
      </div>
    </section>

    <!-- Sidebar lọc / tìm kiếm (3 phần) -->
    <aside class="sidebar">
      <!-- Phần 1: Tìm kiếm -->
      <div class="side-block">
        <h4>Tìm kiếm</h4>
        <input
          v-model="q"
          type="text"
          placeholder="Tìm theo tên..."
          @input="page = 1"
        />
      </div>

      <!-- Phần 2: Lọc theo danh mục -->
      <div class="side-block">
        <h4>Danh mục</h4>
        <div class="categories">
          <label v-for="c in categories" :key="c">
            <input
              type="checkbox"
              :value="c"
              v-model="selectedCategories"
              @change="page = 1"
            />
            {{ c }}
          </label>
        </div>
      </div>

      <!-- Phần 3: Lọc bổ sung (khoảng giá) -->
      <div class="side-block">
        <h4>Lọc nâng cao</h4>
        <label>
          Giá từ:
          <input type="number" v-model.number="priceMin" min="0" />
        </label>
        <label>
          đến:
          <input type="number" v-model.number="priceMax" min="0" />
        </label>
        <div style="margin-top:8px;">
          <button class="btn" @click="resetFilters">Đặt lại</button>
        </div>
      </div>
    </aside>
  </div>
</template>

<script>
export default {
name: 'store',
  data() {
    return {
      // mẫu sản phẩm (thay bằng fetch API khi cần)
      products: [
        { id: 1, name: "Giày A", category: "Nam", price: 450000, image: "https://via.placeholder.com/220x150" },
        { id: 2, name: "Giày B", category: "Nữ", price: 350000, image: "https://via.placeholder.com/220x150" },
        { id: 3, name: "Giày C", category: "Trẻ em", price: 200000, image: "https://via.placeholder.com/220x150" },
        { id: 4, name: "Giày D", category: "Nam", price: 550000, image: "https://via.placeholder.com/220x150" },
        { id: 5, name: "Giày E", category: "Nữ", price: 300000, image: "https://via.placeholder.com/220x150" },
        // ... thêm sản phẩm mẫu
      ],
      q: "",
      selectedCategories: [],
      priceMin: null,
      priceMax: null,
      sortBy: "",
      page: 1,
    };
  },
  computed: {
    categories() {
      // lấy danh sách category duy nhất từ products
      const set = new Set(this.products.map((p) => p.category));
      return Array.from(set);
    },
    filteredProducts() {
      let res = this.products.slice();

      // tìm kiếm theo tên
      if (this.q && this.q.trim()) {
        const s = this.q.trim().toLowerCase();
        res = res.filter((p) => p.name.toLowerCase().includes(s));
      }

      // lọc theo category (nếu có chọn)
      if (this.selectedCategories.length) {
        res = res.filter((p) => this.selectedCategories.includes(p.category));
      }

      // lọc theo giá
      if (this.priceMin != null && this.priceMin !== "") {
        res = res.filter((p) => p.price >= this.priceMin);
      }
      if (this.priceMax != null && this.priceMax !== "") {
        res = res.filter((p) => p.price <= this.priceMax);
      }

      // sắp xếp
      if (this.sortBy === "price-asc") {
        res.sort((a, b) => a.price - b.price);
      } else if (this.sortBy === "price-desc") {
        res.sort((a, b) => b.price - a.price);
      } else if (this.sortBy === "name-asc") {
        res.sort((a, b) => a.name.localeCompare(b.name));
      }

      return res;
    },
  },
  methods: {
    formatPrice(v) {
      return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(v);
    },
    resetFilters() {
      this.q = "";
      this.selectedCategories = [];
      this.priceMin = null;
      this.priceMax = null;
      this.sortBy = "";
    },
  },
};
</script>

<style scoped>
/* Layout container: tách 7 : 3 */
.container {
  display: grid;
  grid-template-columns: 7fr 3fr;
  gap: 20px;
  align-items: start;
  padding: 16px;
  box-sizing: border-box;
}

/* PRODUCTS (7 phần) */
.products {
  background: #fff;
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 0 0 rgba(0,0,0,0); /* nếu muốn shadow thay đổi */
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}

.product-card {
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #fafafa;
}

.thumb {
  width: 100%;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #f3f3f3;
}

.thumb img {
  max-width: 100%;
  max-height: 100%;
  object-fit: cover;
}

.info {
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.name {
  margin: 0;
  font-size: 14px;
}

.category {
  margin: 0;
  font-size: 12px;
  color: #666;
}

.price {
  font-weight: 700;
}

.btn {
  margin-top: auto;
  padding: 6px 8px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: #1976d2;
  color: #fff;
}

/* SIDEBAR (3 phần) */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.side-block {
  background: #fff;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #eee;
}

.side-block h4 {
  margin: 0 0 8px 0;
  font-size: 15px;
}

.side-block input[type="text"],
.side-block input[type="number"],
.side-block select {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
  margin-top: 6px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

/* categories list */
.categories {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 160px;
  overflow: auto;
}

/* Responsive: nhỏ màn hình -> stack theo cột */
@media (max-width: 900px) {
  .container {
    grid-template-columns: 1fr;
  }
}
</style>
