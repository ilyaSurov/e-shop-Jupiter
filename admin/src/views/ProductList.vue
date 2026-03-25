<template>
  <div class="page">
    <div class="page-header">
      <h1>Товары</h1>
      <button class="btn-primary" @click="openCreate">+ Добавить товар</button>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <input v-model="filters.search" placeholder="Поиск по названию/SKU" class="filter-input" @input="debouncedFetch" />
      <select v-model="filters.categoryId" class="filter-select" @change="fetchNow">
        <option value="">Все категории</option>
        <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
      <input v-model="filters.brand" placeholder="Бренд" class="filter-input filter-input--sm" @input="debouncedFetch" />
      <select v-model="filters.inStock" class="filter-select filter-select--sm" @change="fetchNow">
        <option value="">Все</option>
        <option value="true">В наличии</option>
        <option value="false">Нет в наличии</option>
      </select>
      <input v-model="filters.priceFrom" placeholder="Цена от" type="number" class="filter-input filter-input--xs" @input="debouncedFetch" />
      <input v-model="filters.priceTo" placeholder="Цена до" type="number" class="filter-input filter-input--xs" @input="debouncedFetch" />
      <button class="btn-reset" @click="resetFilters">Сбросить</button>
    </div>

    <!-- Bulk actions -->
    <div class="bulk-bar" v-if="selected.length">
      <span>Выбрано: {{ selected.length }}</span>
      <button class="btn-sm btn-danger" @click="bulkDelete">Удалить</button>
    </div>

    <!-- Table -->
    <div class="table-card">
      <div v-if="store.loading" class="loading-state">Загрузка...</div>
      <div v-else-if="!store.items.length" class="empty-state">Товары не найдены</div>
      <table v-else class="data-table">
        <thead>
          <tr>
            <th class="check-col"><input type="checkbox" @change="toggleAll" :checked="selected.length === store.items.length" /></th>
            <th @click="setSort('name')" class="sortable">Название <span class="sort-icon">{{ sortIcon('name') }}</span></th>
            <th @click="setSort('price')" class="sortable">Цена <span class="sort-icon">{{ sortIcon('price') }}</span></th>
            <th>SKU</th>
            <th>Остаток</th>
            <th>Категория</th>
            <th>Бренд</th>
            <th @click="setSort('createdAt')" class="sortable">Создан <span class="sort-icon">{{ sortIcon('createdAt') }}</span></th>
            <th class="actions-col">Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in store.items" :key="p.id" :class="{ 'row--selected': selected.includes(p.id) }">
            <td><input type="checkbox" :value="p.id" v-model="selected" /></td>
            <td>
              <div class="prod-name">{{ p.name }}</div>
              <div v-if="p.mainImage" class="prod-img-hint">{{ p.mainImage.slice(0, 30) }}…</div>
            </td>
            <td>{{ p.price.toLocaleString('ru-RU') }} ₽</td>
            <td class="mono">{{ p.sku ?? '—' }}</td>
            <td>
              <span :class="['stock-badge', p.inStock > 0 ? 'stock-badge--in' : 'stock-badge--out']">
                {{ p.inStock > 0 ? p.inStock : '0' }}
              </span>
            </td>
            <td>{{ p.category?.name ?? (p.categoryId ? p.categoryId.slice(0, 8) + '…' : '—') }}</td>
            <td>{{ p.brand ?? '—' }}</td>
            <td class="date-cell">{{ formatDate(p.createdAt) }}</td>
            <td>
              <div class="row-actions">
                <button class="btn-icon" title="Редактировать" @click="openEdit(p)">✏️</button>
                <button class="btn-icon btn-icon--danger" title="Удалить" @click="confirmDelete(p.id)">🗑️</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <Paginator :page="store.page" :limit="store.limit" :total="store.total" @change="onPageChange" />

    <!-- Modal: create/edit -->
    <Modal v-if="showModal" :title="editItem ? 'Редактировать товар' : 'Добавить товар'" width="680px" @close="closeModal">
      <form class="form" @submit.prevent="saveProduct">
        <div class="form-row">
          <div class="field">
            <label>Название *</label>
            <input v-model="form.name" required class="input" />
          </div>
          <div class="field">
            <label>SKU</label>
            <input v-model="form.sku" class="input" />
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>Цена *</label>
            <input v-model.number="form.price" type="number" min="0" step="0.01" required class="input" />
          </div>
          <div class="field">
            <label>Остаток</label>
            <input v-model.number="form.inStock" type="number" min="0" class="input" />
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label>Категория *</label>
            <select v-model="form.categoryId" required class="input">
              <option value="">Выберите категорию</option>
              <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>
          <div class="field">
            <label>Бренд</label>
            <input v-model="form.brand" class="input" />
          </div>
        </div>
        <div class="field">
          <label>Главное изображение</label>
          <div class="img-upload-row">
            <div v-if="form.mainImage" class="img-preview">
              <img :src="imgSrc(form.mainImage)" alt="preview" />
              <button type="button" class="img-remove" @click="form.mainImage = ''">✕</button>
            </div>
            <label class="upload-btn" :class="{ 'upload-btn--loading': uploadingMain }">
              <span>{{ uploadingMain ? 'Загрузка...' : (form.mainImage ? 'Заменить' : '+ Загрузить') }}</span>
              <input type="file" accept="image/*" class="hidden-file" :disabled="uploadingMain" @change="pickMainImage" />
            </label>
          </div>
        </div>
        <div class="field">
          <label>Галерея изображений</label>
          <div class="gallery-grid">
            <div v-for="(url, idx) in form.images" :key="idx" class="gallery-item">
              <img :src="imgSrc(url)" alt="" />
              <button type="button" class="img-remove" @click="removeGalleryImage(idx)">✕</button>
            </div>
            <label class="upload-btn upload-btn--sm" :class="{ 'upload-btn--loading': uploadingGallery }">
              <span>{{ uploadingGallery ? '...' : '+ Добавить' }}</span>
              <input type="file" accept="image/*" multiple class="hidden-file" :disabled="uploadingGallery" @change="pickGalleryImages" />
            </label>
          </div>
        </div>
        <div class="field">
          <label>Описание</label>
          <textarea v-model="form.description" class="input textarea" rows="3"></textarea>
        </div>
        <div class="field">
          <label>Характеристики (JSON)</label>
          <textarea v-model="characteristicsRaw" class="input textarea mono" rows="4" placeholder='{"weight": 1.5, "color": "red"}'></textarea>
          <span v-if="charError" class="field-error">{{ charError }}</span>
        </div>
        <div v-if="formError" class="form-error">{{ formError }}</div>
      </form>
      <template #footer>
        <button class="btn-secondary" @click="closeModal">Отмена</button>
        <button class="btn-primary" @click="saveProduct" :disabled="saving">
          {{ saving ? 'Сохранение...' : (editItem ? 'Сохранить' : 'Создать') }}
        </button>
      </template>
    </Modal>

    <!-- Confirm delete -->
    <Modal v-if="deleteId" title="Удалить товар?" width="400px" @close="deleteId = null">
      <p style="color:#64748b;font-size:14px">Это действие необратимо. Товар будет удалён из каталога.</p>
      <template #footer>
        <button class="btn-secondary" @click="deleteId = null">Отмена</button>
        <button class="btn-danger" @click="doDelete" :disabled="saving">Удалить</button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useProductsStore, type Product } from '../stores/products'
import { useCategoriesStore } from '../stores/categories'
import Paginator from '../components/Paginator.vue'
import Modal from '../components/Modal.vue'

const CATALOG_BASE = 'http://26.84.166.84:3002'
function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const store = useProductsStore()
const catStore = useCategoriesStore()

const categories = ref<{ id: string; name: string }[]>([])
const selected = ref<string[]>([])
const deleteId = ref<string | null>(null)
const showModal = ref(false)
const editItem = ref<Product | null>(null)
const saving = ref(false)
const formError = ref('')
const charError = ref('')
const characteristicsRaw = ref('')

const filters = reactive({
  search: '', categoryId: '', brand: '', inStock: '', priceFrom: '', priceTo: '',
})
const sortBy = ref('createdAt')
const sortDir = ref<'asc' | 'desc'>('desc')

function sortIcon(field: string) {
  if (sortBy.value !== field) return '↕'
  return sortDir.value === 'asc' ? '↑' : '↓'
}

function setSort(field: string) {
  if (sortBy.value === field) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  else { sortBy.value = field; sortDir.value = 'asc' }
  fetchNow()
}

const form = reactive<{
  name: string; sku: string; price: number; inStock: number;
  categoryId: string; brand: string; mainImage: string; images: string[]; description: string;
}>({
  name: '', sku: '', price: 0, inStock: 0, categoryId: '', brand: '', mainImage: '', images: [], description: '',
})

const uploadingMain = ref(false)
const uploadingGallery = ref(false)

async function pickMainImage(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  uploadingMain.value = true
  try { form.mainImage = await store.uploadImage(file) }
  catch { alert('Ошибка загрузки изображения') }
  finally { uploadingMain.value = false; (e.target as HTMLInputElement).value = '' }
}

async function pickGalleryImages(e: Event) {
  const files = Array.from((e.target as HTMLInputElement).files ?? [])
  if (!files.length) return
  uploadingGallery.value = true
  try {
    for (const file of files) {
      const url = await store.uploadImage(file)
      form.images.push(url)
    }
  } catch { alert('Ошибка загрузки изображения') }
  finally { uploadingGallery.value = false; (e.target as HTMLInputElement).value = '' }
}

function removeGalleryImage(idx: number) { form.images.splice(idx, 1) }

let debounceTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchNow, 400)
}

function fetchNow() {
  store.fetchProducts({
    page: 1, limit: 20,
    search: filters.search || undefined,
    categoryId: filters.categoryId || undefined,
    brand: filters.brand || undefined,
    inStock: filters.inStock || undefined,
    priceFrom: filters.priceFrom || undefined,
    priceTo: filters.priceTo || undefined,
    orderBy: sortBy.value,
    order: sortDir.value,
  })
}

function resetFilters() {
  Object.assign(filters, { search: '', categoryId: '', brand: '', inStock: '', priceFrom: '', priceTo: '' })
  fetchNow()
}

function onPageChange(p: number) {
  store.fetchProducts({
    page: p, limit: 20,
    search: filters.search || undefined,
    categoryId: filters.categoryId || undefined,
    brand: filters.brand || undefined,
    inStock: filters.inStock || undefined,
    orderBy: sortBy.value, order: sortDir.value,
  })
}

function toggleAll(e: Event) {
  selected.value = (e.target as HTMLInputElement).checked ? store.items.map((p) => p.id) : []
}

function openCreate() {
  editItem.value = null
  Object.assign(form, { name: '', sku: '', price: 0, inStock: 0, categoryId: '', brand: '', mainImage: '', images: [], description: '' })
  characteristicsRaw.value = ''
  charError.value = ''; formError.value = ''
  showModal.value = true
}

function openEdit(p: Product) {
  editItem.value = p
  Object.assign(form, {
    name: p.name, sku: p.sku ?? '', price: p.price, inStock: p.inStock,
    categoryId: p.categoryId ?? '', brand: p.brand ?? '', mainImage: p.mainImage ?? '',
    images: [...(p.images ?? [])], description: p.description ?? '',
  })
  characteristicsRaw.value = p.characteristics ? JSON.stringify(p.characteristics, null, 2) : ''
  charError.value = ''; formError.value = ''
  showModal.value = true
}

function closeModal() { showModal.value = false; editItem.value = null }

async function saveProduct() {
  charError.value = ''; formError.value = ''
  let characteristics: Record<string, unknown> | undefined
  if (characteristicsRaw.value.trim()) {
    try { characteristics = JSON.parse(characteristicsRaw.value) }
    catch { charError.value = 'Невалидный JSON'; return }
  }

  saving.value = true
  try {
    const payload = {
      name: form.name, sku: form.sku || null, price: form.price, inStock: form.inStock,
      categoryId: form.categoryId || null, brand: form.brand || null,
      mainImage: form.mainImage || null, images: form.images,
      description: form.description || null, characteristics: characteristics ?? null,
    }
    if (editItem.value) {
      await store.updateProduct(editItem.value.id, payload)
    } else {
      await store.createProduct(payload as Parameters<typeof store.createProduct>[0])
    }
    closeModal()
    fetchNow()
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } }; message?: string }
    formError.value = err.response?.data?.message ?? err.message ?? 'Ошибка сохранения'
  } finally {
    saving.value = false
  }
}

function confirmDelete(id: string) { deleteId.value = id }

async function doDelete() {
  if (!deleteId.value) return
  saving.value = true
  try {
    await store.deleteProduct(deleteId.value)
    deleteId.value = null
    fetchNow()
  } finally { saving.value = false }
}

async function bulkDelete() {
  if (!confirm(`Удалить ${selected.value.length} товаров?`)) return
  for (const id of selected.value) await store.deleteProduct(id)
  selected.value = []
  fetchNow()
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' })
}

onMounted(async () => {
  await catStore.fetchCategories()
  categories.value = catStore.items
  fetchNow()
})
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-header h1 { font-size: 22px; font-weight: 700; color: #1e293b; margin: 0; }

.filters-bar {
  display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
  background: #fff; padding: 12px 16px; border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.filter-input {
  padding: 7px 12px; border: 1.5px solid #e2e8f0;
  border-radius: 7px; font-size: 13px; min-width: 180px; outline: none;
}
.filter-input--sm { min-width: 120px; }
.filter-input--xs { min-width: 90px; }
.filter-input:focus { border-color: #3b82f6; }
.filter-select {
  padding: 7px 10px; border: 1.5px solid #e2e8f0;
  border-radius: 7px; font-size: 13px; background: #fff; cursor: pointer;
}
.filter-select--sm { min-width: 120px; }
.btn-reset {
  padding: 7px 14px; background: #f1f5f9; border: none;
  border-radius: 7px; font-size: 13px; cursor: pointer; color: #475569;
}
.btn-reset:hover { background: #e2e8f0; }

.bulk-bar {
  display: flex; align-items: center; gap: 12px;
  background: #eff6ff; padding: 10px 16px; border-radius: 8px;
  font-size: 14px; color: #1d4ed8;
}

.table-card {
  background: #fff; border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06); overflow: auto;
}
.data-table { width: 100%; border-collapse: collapse; min-width: 900px; }
.data-table th {
  background: #f8fafc; padding: 10px 14px;
  text-align: left; font-size: 12px; font-weight: 600;
  color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
}
.data-table th.sortable { cursor: pointer; user-select: none; }
.data-table th.sortable:hover { color: #1e293b; }
.sort-icon { margin-left: 4px; }
.data-table td {
  padding: 11px 14px; font-size: 13px; color: #334155;
  border-bottom: 1px solid #f1f5f9; vertical-align: middle;
}
.data-table tr:last-child td { border-bottom: none; }
.data-table tr.row--selected td { background: #eff6ff; }
.check-col { width: 40px; }
.actions-col { width: 90px; }
.prod-name { font-weight: 500; }
.prod-img-hint { font-size: 11px; color: #94a3b8; }
.mono { font-family: monospace; font-size: 12px; }
.date-cell { white-space: nowrap; color: #64748b; font-size: 12px; }
.stock-badge {
  display: inline-block; padding: 2px 8px; border-radius: 10px;
  font-size: 12px; font-weight: 600;
}
.stock-badge--in  { background: #dcfce7; color: #166534; }
.stock-badge--out { background: #fee2e2; color: #991b1b; }
.row-actions { display: flex; gap: 4px; }
.btn-icon {
  background: none; border: 1px solid #e2e8f0;
  border-radius: 6px; padding: 4px 7px; cursor: pointer; font-size: 14px;
}
.btn-icon:hover { background: #f1f5f9; }
.btn-icon--danger:hover { background: #fee2e2; border-color: #fca5a5; }

/* Form */
.form { display: flex; flex-direction: column; gap: 14px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.field { display: flex; flex-direction: column; gap: 5px; }
.field label { font-size: 13px; font-weight: 600; color: #374151; }
.input {
  padding: 8px 12px; border: 1.5px solid #e2e8f0;
  border-radius: 7px; font-size: 13px; outline: none;
  transition: border-color 0.2s;
}
.input:focus { border-color: #3b82f6; }
.textarea { resize: vertical; font-family: inherit; }
.field-error, .form-error {
  font-size: 12px; color: #dc2626; margin-top: 2px;
}
.form-error {
  background: #fee2e2; padding: 8px 12px; border-radius: 6px; font-size: 13px;
}

/* Buttons */
.btn-primary {
  padding: 8px 18px; background: #1e3a8a; color: #fff;
  border: none; border-radius: 7px; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: background 0.15s;
}
.btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-secondary {
  padding: 8px 18px; background: #f1f5f9; color: #475569;
  border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer;
}
.btn-secondary:hover { background: #e2e8f0; }
.btn-danger {
  padding: 8px 18px; background: #dc2626; color: #fff;
  border: none; border-radius: 7px; font-size: 14px; font-weight: 600;
  cursor: pointer; transition: background 0.15s;
}
.btn-danger:hover:not(:disabled) { background: #b91c1c; }
.btn-danger:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-sm { padding: 5px 12px; font-size: 13px; }
.loading-state { padding: 24px; text-align: center; color: #94a3b8; }
.empty-state { padding: 40px; text-align: center; color: #94a3b8; font-size: 14px; }

/* Image upload */
.hidden-file { display: none; }
.img-upload-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.img-preview {
  position: relative; width: 72px; height: 72px; border-radius: 8px;
  border: 1.5px solid #e2e8f0; overflow: hidden;
}
.img-preview img { width: 100%; height: 100%; object-fit: cover; }
.img-remove {
  position: absolute; top: 2px; right: 2px; width: 18px; height: 18px;
  border-radius: 50%; background: rgba(0,0,0,0.55); color: #fff;
  border: none; font-size: 10px; cursor: pointer; line-height: 18px; text-align: center; padding: 0;
}
.upload-btn {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 7px 14px; background: #f1f5f9; border: 1.5px dashed #cbd5e1;
  border-radius: 8px; font-size: 13px; color: #475569; cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.upload-btn:hover { background: #e2e8f0; border-color: #94a3b8; }
.upload-btn--loading { opacity: 0.6; pointer-events: none; }
.upload-btn--sm { padding: 5px 10px; font-size: 12px; }
.gallery-grid { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.gallery-item {
  position: relative; width: 64px; height: 64px; border-radius: 7px;
  border: 1.5px solid #e2e8f0; overflow: hidden;
}
.gallery-item img { width: 100%; height: 100%; object-fit: cover; }
</style>
