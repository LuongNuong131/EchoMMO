<template>
  <div class="p-4">
    <!-- Tabs -->
    <nav class="flex items-center space-x-4 mb-6">
      <button 
        @click="activeTab = 'market'" 
        :class="activeTab === 'market' ? 'tab-active' : 'tab-inactive'"
      >
        MARKET
      </button>
      <button 
        @click="activeTab = 'trade'" 
        :class="activeTab === 'trade' ? 'tab-active' : 'tab-inactive'"
      >
        TRADE
      </button>
    </nav>

    <!-- MARKET Tab -->
    <div v-if="activeTab === 'market'">
      <!-- Filter Form -->
      <form @submit.prevent="applyFilter" class="mb-6 p-4 border rounded bg-gray-800 flex flex-col md:flex-row md:items-end md:space-x-4 gap-4">
        <!-- Search -->
        <div class="flex-1">
          <label class="block mb-1 text-gray-300 text-sm">Search Item</label>
          <input type="text" v-model="filterForm.search" placeholder="Enter item name..." class="w-full p-2 rounded border border-gray-600 bg-gray-900 text-white"/>
        </div>

        <!-- Type Filter -->
        <div>
          <label class="block mb-1 text-gray-300 text-sm">Type</label>
          <select v-model="filterForm.type" class="p-2 rounded border border-gray-600 bg-gray-900 text-white">
            <option value="">All</option>
            <option value="weapon">Weapon</option>
            <option value="armor">Armor</option>
            <option value="accessory">Accessory</option>
          </select>
        </div>

        <!-- Max Price -->
        <div>
          <label class="block mb-1 text-gray-300 text-sm">Max Price</label>
          <input type="number" v-model.number="filterForm.maxPrice" placeholder="Any" class="p-2 rounded border border-gray-600 bg-gray-900 text-white w-24"/>
        </div>

        <!-- Submit -->
        <div>
          <button type="submit" class="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded text-white font-medium">Filter</button>
        </div>
      </form>

      <!-- Product Grid -->
      <div class="grid">
        <div v-for="item in filteredItems" :key="item.id" class="product-card" :class="item.type">
          <div class="badge">{{ item.rarity }}</div>
          <img :src="item.image" alt="" class="product-img"/>
          <h3>{{ item.name }}</h3>
          <p>Type: {{ item.type }}</p>
          <p>Price: {{ item.price }} gold</p>
        </div>
      </div>
    </div>

    <!-- TRADE Tab -->
    <div v-if="activeTab === 'trade'">
      <p class="text-gray-400">TRADE tab is empty for now.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Item {
  id: number
  name: string
  type: string
  price: number
  image: string
  rarity: string
}

const activeTab = ref('market')

const items = ref<Item[]>([
  { id: 1, name: 'Sword of Valor', type: 'weapon', price: 100, image: '/images/sword.png', rarity: 'Rare' },
  { id: 2, name: 'Steel Armor', type: 'armor', price: 200, image: '/images/armor.png', rarity: 'Epic' },
  { id: 3, name: 'Healing Ring', type: 'accessory', price: 50, image: '/images/ring.png', rarity: 'Common' },
  { id: 4, name: 'Bow of Accuracy', type: 'weapon', price: 150, image: '/images/bow.png', rarity: 'Epic' },
  { id: 5, name: 'Magic Cloak', type: 'armor', price: 120, image: '/images/cloak.png', rarity: 'Rare' },
  { id: 6, name: 'Amulet of Power', type: 'accessory', price: 80, image: '/images/amulet.png', rarity: 'Rare' },
])

const filterForm = ref({
  search: '',
  type: '',
  maxPrice: null as number | null,
})

const filteredItems = ref([...items.value])

function applyFilter() {
  filteredItems.value = items.value.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(filterForm.value.search.toLowerCase())
    const matchesType = filterForm.value.type ? item.type === filterForm.value.type : true
    const matchesPrice = filterForm.value.maxPrice != null ? item.price <= filterForm.value.maxPrice : true
    return matchesSearch && matchesType && matchesPrice
  })
}
</script>

<style scoped>
/* Tabs */
nav button {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight:600;
  transition:0.2s;
}
.tab-active {
  background:#10b981;
  color:white;
  box-shadow:0 4px 10px rgba(0,0,0,0.4);
}
.tab-inactive {
  background:#374151;
  color:#d1d5db;
}
.tab-inactive:hover {
  background:#4b5563;
  color:white;
  box-shadow:0 2px 6px rgba(0,0,0,0.3);
}

/* Grid sản phẩm */
.grid { display:grid; grid-template-columns:repeat(4,1fr); gap:1rem; }
.product-card {
  background:#1f2937; border-radius:0.5rem; overflow:hidden; cursor:pointer; transition:all 0.3s ease; text-align:center; position:relative; border:2px solid transparent;
}
.product-card:hover { background:#111827; transform:translateY(-5px); box-shadow:0 6px 20px rgba(0,0,0,0.6); }
.product-card.weapon { border-color:#3b82f6; }
.product-card.armor { border-color:#f59e0b; }
.product-card.accessory { border-color:#a78bfa; }

.product-img { width:100%; height:140px; object-fit:contain; margin-bottom:0.5rem; }
.product-card h3 { font-weight:600; margin-bottom:0.25rem; color:#f9fafb; font-size:1rem; }
.product-card p { color:#d1d5db; font-size:0.875rem; margin:0.15rem 0; }

/* Badge rarity */
.badge { position:absolute; top:0.5rem; right:0.5rem; font-size:0.75rem; font-weight:600; padding:0.15rem 0.5rem; border-radius:0.25rem; }
.product-card.weapon .badge { background:#3b82f6; color:white; }
.product-card.armor .badge { background:#f59e0b; color:#111827; }
.product-card.accessory .badge { background:#a78bfa; color:white; }

/* Responsive */
@media (max-width:1024px){.grid{grid-template-columns:repeat(3,1fr);}}
@media (max-width:768px){.grid{grid-template-columns:repeat(2,1fr);}}
@media (max-width:480px){.grid{grid-template-columns:repeat(1,1fr);}}
</style>
