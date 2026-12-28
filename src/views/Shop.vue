<template>
  <div class="shop">
    <header class="shop-header">
      <h1>🛒 Boutique</h1>
      <div class="gems-balance">💎 {{ gamification.gems }}</div>
    </header>

    <main class="shop-main">
      <p v-if="shopMessage" class="shop-message" role="status">{{ shopMessage }}</p>
      <div class="category-tabs">
        <button
          v-for="cat in categories"
          :key="cat.id"
          class="tab-btn"
          :class="{ active: activeCategory === cat.id }"
          @click="activeCategory = cat.id"
        >
          {{ cat.icon }} {{ cat.name }}
        </button>
      </div>

      <div class="items-grid">
        <div
          v-for="item in filteredItems"
          :key="item.id"
          class="item-card"
          :class="{ owned: cosmetics.isOwned(item.id), equipped: isEquipped(item) }"
        >
          <div class="item-icon">{{ item.icon }}</div>
          <div class="item-info">
            <span class="item-name">{{ item.name }}</span>
            <span class="item-desc">{{ item.description }}</span>
          </div>
          <button
            v-if="!cosmetics.isOwned(item.id)"
            class="buy-btn"
            :disabled="gamification.gems < item.price"
            @click="buyItem(item)"
          >
            💎 {{ item.price }}
          </button>
          <button
            v-else-if="!isEquipped(item)"
            class="equip-btn"
            @click="equipItem(item)"
          >
            Équiper
          </button>
          <button
            v-else
            class="unequip-btn"
            @click="unequipItem(item)"
          >
            ✓ Équipé
          </button>
        </div>
      </div>
    </main>

    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGamificationStore } from '../stores/gamification'
import { useCosmeticsStore } from '../stores/cosmetics'
import { cosmetics as cosmeticsData } from '../data/lessons'
import BottomNav from '../components/BottomNav.vue'
import { hapticTap, hapticSuccess } from '../utils/haptics'
import { playQuest } from '../utils/sounds'

const gamification = useGamificationStore()
const cosmetics = useCosmeticsStore()
const activeCategory = ref('all')
const shopMessage = ref('')

const categories = [
  { id: 'all', name: 'Tout', icon: '🛍️' },
  { id: 'theme', name: 'Thèmes', icon: '🎨' },
  { id: 'frame', name: 'Cadres', icon: '🖼️' },
  { id: 'mascot', name: 'Mascottes', icon: '🐾' }
]

const filteredItems = computed(() => {
  if (activeCategory.value === 'all') return cosmeticsData
  return cosmeticsData.filter(c => c.type === activeCategory.value)
})

onMounted(() => {
  gamification.loadFromStorage()
  cosmetics.loadFromStorage()
})

function isEquipped(item) {
  if (item.type === 'theme') return cosmetics.equippedTheme === item.id
  if (item.type === 'frame') return cosmetics.equippedFrame === item.id
  if (item.type === 'mascot') return cosmetics.equippedMascot === item.id
  return false
}

function buyItem(item) {
  if (gamification.gems < item.price) {
    shopMessage.value = 'Vous n’avez pas assez de gemmes.'
    return
  }
  hapticTap()
  if (gamification.spendGems(item.price)) {
    cosmetics.ownItem(item.id)
    cosmetics.equip(item)
    shopMessage.value = `${item.name} acheté et équipé.`
    hapticSuccess()
    playQuest()
  }
}

function equipItem(item) {
  hapticTap()
  const equipped = cosmetics.equip(item)
  shopMessage.value = equipped ? `${item.name} est équipé.` : 'Cet article doit être acheté avant de l’équiper.'
  if (equipped) hapticSuccess()
}

function unequipItem(item) {
  hapticTap()
  cosmetics.unequip(item.id)
  shopMessage.value = `${item.name} a été retiré.`
}
</script>

<style scoped>
.shop {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--color-bg-alt);
}

.shop-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--color-card);
  padding: 1rem;
  border-bottom: 2px solid var(--color-border);
}

.shop-header h1 {
  font-size: 1.5rem;
}

.gems-balance {
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--color-gold);
  background: var(--color-bg-alt);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-lg);
}

.shop-main {
  flex: 1;
  padding: 1rem;
  padding-bottom: calc(6rem + env(safe-area-inset-bottom));
}

.shop-message {
  margin-bottom: 1rem;
  padding: 0.75rem;
  color: var(--color-secondary);
  background: var(--color-card);
  border: 2px solid var(--color-secondary);
  border-radius: var(--radius-md);
}

.category-tabs {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.tab-btn {
  white-space: nowrap;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-lg);
  background: var(--color-card);
  border: 2px solid var(--color-border);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--color-text);
}

.tab-btn.active {
  background: var(--color-secondary);
  color: white;
  border-color: var(--color-secondary);
}

.items-grid {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.item-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--color-card);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 1rem;
}

.item-card.owned {
  border-color: var(--color-secondary);
}

.item-card.equipped {
  border-color: var(--color-primary);
  background: linear-gradient(135deg, var(--color-card) 0%, #f0fff0 100%);
}

:root[data-theme='dark'] .item-card.equipped {
  background: linear-gradient(135deg, var(--color-card) 0%, #1a3a1a 100%);
}

.item-icon {
  font-size: 2.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-alt);
  border-radius: var(--radius-md);
}

.item-info {
  flex: 1;
}

.item-name {
  display: block;
  font-weight: bold;
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.item-desc {
  display: block;
  font-size: 0.85rem;
  color: var(--color-text-light);
}

.buy-btn {
  background: var(--color-gold);
  color: #000;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: bold;
  font-size: 0.875rem;
  cursor: pointer;
  border: none;
  white-space: nowrap;
}

.buy-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.equip-btn {
  background: var(--color-secondary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: bold;
  font-size: 0.875rem;
  cursor: pointer;
  border: none;
  white-space: nowrap;
}

.unequip-btn {
  background: var(--color-primary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  font-weight: bold;
  font-size: 0.875rem;
  cursor: pointer;
  border: none;
  white-space: nowrap;
}





</style>
