<template>
  <div class="page">
    <div class="page-header">
      <h1>Категории</h1>
      <button class="btn-primary" @click="openCreate">+ Добавить категорию</button>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <input v-model="search" placeholder="Поиск по названию" class="filter-input" @input="debouncedFetch" />
      <select v-model="typeFilter" class="filter-select" @change="fetchNow">
        <option value="">Все</option>
        <option value="root">Корневые</option>
        <option value="sub">Дочерние</option>
      </select>
      <button class="btn-reset" @click="resetFilters">Сбросить</button>
      <button class="btn-toggle-view" @click="viewMode = viewMode === 'tree' ? 'flat' : 'tree'">
        {{ viewMode === 'tree' ? '📋 Плоский список' : '🌳 Дерево' }}
      </button>
    </div>

    <div class="table-card">
      <div v-if="store.loading" class="loading-state">Загрузка...</div>
      <div v-else-if="!store.items.length" class="empty-state">Категорий пока нет</div>

      <!-- Tree view -->
      <template v-else-if="viewMode === 'tree'">
        <div class="tree-header">
          <span>Название</span>
          <span>Slug</span>
          <span>Подкатегорий</span>
          <span>Создана</span>
          <span>Действия</span>
        </div>
        <CategoryTreeNode
          v-for="c in store.tree"
          :key="c.id"
          :node="c"
          :depth="0"
          @edit="openEdit"
          @delete="confirmDelete"
        />
      </template>

      <!-- Flat table view -->
      <table v-else class="data-table">
        <thead>
          <tr>
            <th>Название</th>
            <th>Slug</th>
            <th>Родитель</th>
            <th>Описание</th>
            <th>Создана</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in store.items" :key="c.id">
            <td><strong>{{ c.name }}</strong></td>
            <td class="mono">{{ c.slug }}</td>
            <td>{{ parentName(c.parentId) }}</td>
            <td class="desc-cell">{{ c.description ?? '—' }}</td>
            <td class="date-cell">{{ formatDate(c.createdAt) }}</td>
            <td>
              <div class="row-actions">
                <button class="btn-icon" @click="openEdit(c)">✏️</button>
                <button class="btn-icon btn-icon--danger" @click="confirmDelete(c.id)">🗑️</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal: create/edit -->
    <Modal v-if="showModal" :title="editItem ? 'Редактировать категорию' : 'Добавить категорию'" @close="closeModal">
      <form class="form" @submit.prevent="saveCategory">
        <div class="field">
          <label>Название *</label>
          <input v-model="form.name" required class="input" @input="autoSlug" />
        </div>
        <div class="field">
          <label>Slug *</label>
          <input v-model="form.slug" required class="input" placeholder="my-category" />
        </div>
        <div class="field">
          <label>Родительская категория</label>
          <select v-model="form.parentId" class="input">
            <option value="">— Корневая категория —</option>
            <option
              v-for="c in availableParents"
              :key="c.id"
              :value="c.id"
            >{{ c.name }}</option>
          </select>
        </div>
        <div class="field">
          <label>Описание</label>
          <textarea v-model="form.description" class="input textarea" rows="3"></textarea>
        </div>
        <div class="field">
          <label>Изображение категории</label>
          <div class="img-upload-row">
            <div v-if="form.image" class="img-preview">
              <img :src="imgSrc(form.image)" alt="preview" />
              <button type="button" class="img-remove" @click="form.image = ''">✕</button>
            </div>
            <label class="upload-btn" :class="{ 'upload-btn--loading': uploadingImage }">
              <span>{{ uploadingImage ? 'Загрузка...' : (form.image ? 'Заменить' : '+ Загрузить') }}</span>
              <input type="file" accept="image/*" class="hidden-file" :disabled="uploadingImage" @change="pickCategoryImage" />
            </label>
          </div>
        </div>
        <div v-if="formError" class="form-error">{{ formError }}</div>
      </form>
      <template #footer>
        <button class="btn-secondary" @click="closeModal">Отмена</button>
        <button class="btn-primary" @click="saveCategory" :disabled="saving">
          {{ saving ? 'Сохранение...' : (editItem ? 'Сохранить' : 'Создать') }}
        </button>
      </template>
    </Modal>

    <!-- Confirm delete -->
    <Modal v-if="deleteId" title="Удалить категорию?" width="400px" @close="deleteId = null">
      <p class="confirm-text">Удаление возможно только если у категории нет подкатегорий.</p>
      <template #footer>
        <button class="btn-secondary" @click="deleteId = null">Отмена</button>
        <button class="btn-danger" @click="doDelete" :disabled="saving">Удалить</button>
      </template>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, defineComponent, h } from 'vue'
import { useCategoriesStore, type Category } from '../stores/categories'
import Modal from '../components/Modal.vue'

const CATALOG_BASE = 'http://26.84.166.84:3002'
function imgSrc(url: string) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${CATALOG_BASE}${url}`
}

const store = useCategoriesStore()
const search = ref('')
const typeFilter = ref('')
const viewMode = ref<'tree' | 'flat'>('tree')
const showModal = ref(false)
const editItem = ref<Category | null>(null)
const deleteId = ref<string | null>(null)
const saving = ref(false)
const formError = ref('')

const form = reactive({ name: '', slug: '', parentId: '', description: '', image: '' })
const uploadingImage = ref(false)

async function pickCategoryImage(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  uploadingImage.value = true
  try { form.image = await store.uploadImage(file) }
  catch { alert('Ошибка загрузки изображения') }
  finally { uploadingImage.value = false; (e.target as HTMLInputElement).value = '' }
}

const availableParents = computed(() =>
  store.items.filter((c) => !editItem.value || c.id !== editItem.value.id),
)

function parentName(parentId: string | null) {
  if (!parentId) return '—'
  return store.items.find((c) => c.id === parentId)?.name ?? parentId.slice(0, 8)
}

let debounceTimer: ReturnType<typeof setTimeout>
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchNow, 400)
}

function fetchNow() {
  store.fetchCategories({ search: search.value || undefined, type: typeFilter.value || undefined })
}

function resetFilters() {
  search.value = ''; typeFilter.value = ''
  fetchNow()
}

function openCreate() {
  editItem.value = null
  Object.assign(form, { name: '', slug: '', parentId: '', description: '', image: '' })
  formError.value = ''; showModal.value = true
}

function openEdit(c: Category) {
  editItem.value = c
  Object.assign(form, {
    name: c.name, slug: c.slug, parentId: c.parentId ?? '',
    description: c.description ?? '', image: c.image ?? '',
  })
  formError.value = ''; showModal.value = true
}

function closeModal() { showModal.value = false; editItem.value = null }

function autoSlug() {
  if (!editItem.value) {
    form.slug = form.name.toLowerCase()
      .replace(/[а-яё]/g, (char) => {
        const map: Record<string, string> = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya' }
        return map[char] ?? char
      })
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
  }
}

async function saveCategory() {
  formError.value = ''
  saving.value = true
  try {
    const dto = {
      name: form.name,
      slug: form.slug,
      parentId: form.parentId || null,
      description: form.description || undefined,
      image: form.image || null,
    }
    if (editItem.value) {
      await store.updateCategory(editItem.value.id, dto)
    } else {
      await store.createCategory(dto)
    }
    closeModal()
    fetchNow()
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } }; message?: string }
    formError.value = err.response?.data?.message ?? err.message ?? 'Ошибка сохранения'
  } finally { saving.value = false }
}

function confirmDelete(id: string) { deleteId.value = id }

async function doDelete() {
  if (!deleteId.value) return
  saving.value = true
  try {
    await store.deleteCategory(deleteId.value)
    deleteId.value = null
  } catch (e: unknown) {
    const err = e as { response?: { data?: { message?: string } }; message?: string }
    alert(err.response?.data?.message ?? err.message ?? 'Ошибка удаления')
    deleteId.value = null
  } finally { saving.value = false }
}

function formatDate(s: string) {
  return new Date(s).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' })
}

type TreeNodeRender = { (): unknown }

// Recursive tree node component (defined inline)
const CategoryTreeNode: ReturnType<typeof defineComponent> = defineComponent({
  name: 'CategoryTreeNode',
  props: {
    node: { type: Object as () => Category, required: true },
    depth: { type: Number, default: 0 },
  },
  emits: ['edit', 'delete'],
  setup(props, { emit }): TreeNodeRender {
    return (): unknown => h('div', { class: 'tree-node' }, [
      h('div', { class: 'tree-row', style: { paddingLeft: `${16 + props.depth * 24}px` } }, [
        h('span', { class: 'tree-indent' }, props.depth > 0 ? '└ ' : ''),
        h('span', { class: 'tree-name' }, props.node.name),
        h('span', { class: 'tree-slug mono' }, props.node.slug),
        h('span', { class: 'tree-count' }, (props.node.children?.length ?? 0) + ' подкат.'),
        h('span', { class: 'tree-date' }, new Date(props.node.createdAt).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' })),
        h('div', { class: 'row-actions' }, [
          h('button', { class: 'btn-icon', onClick: () => emit('edit', props.node) }, '✏️'),
          h('button', { class: 'btn-icon btn-icon--danger', onClick: () => emit('delete', props.node.id) }, '🗑️'),
        ]),
      ]),
      ...(props.node.children ?? []).map((child: Category) =>
        h(CategoryTreeNode, { node: child, depth: props.depth + 1, onEdit: (c: Category) => emit('edit', c), onDelete: (id: string) => emit('delete', id) }),
      ),
    ])
  },
})

onMounted(fetchNow)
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
  border-radius: 7px; font-size: 13px; outline: none; min-width: 200px;
}
.filter-input:focus { border-color: #3b82f6; }
.filter-select { padding: 7px 10px; border: 1.5px solid #e2e8f0; border-radius: 7px; font-size: 13px; background: #fff; }
.btn-reset { padding: 7px 14px; background: #f1f5f9; border: none; border-radius: 7px; font-size: 13px; cursor: pointer; color: #475569; }
.btn-toggle-view { padding: 7px 14px; background: #eff6ff; border: none; border-radius: 7px; font-size: 13px; cursor: pointer; color: #1d4ed8; }

.table-card {
  background: #fff; border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06); overflow: auto;
}
.data-table { width: 100%; border-collapse: collapse; }
.data-table th {
  background: #f8fafc; padding: 10px 14px;
  text-align: left; font-size: 12px; font-weight: 600;
  color: #64748b; text-transform: uppercase; border-bottom: 1px solid #e2e8f0;
}
.data-table td {
  padding: 11px 14px; font-size: 13px; color: #334155;
  border-bottom: 1px solid #f1f5f9;
}
.data-table tr:last-child td { border-bottom: none; }
.mono { font-family: monospace; font-size: 12px; }
.date-cell { white-space: nowrap; color: #64748b; font-size: 12px; }
.desc-cell { max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row-actions { display: flex; gap: 4px; }
.btn-icon { background: none; border: 1px solid #e2e8f0; border-radius: 6px; padding: 4px 7px; cursor: pointer; font-size: 14px; }
.btn-icon:hover { background: #f1f5f9; }
.btn-icon--danger:hover { background: #fee2e2; border-color: #fca5a5; }

/* Tree */
.tree-header {
  display: grid;
  grid-template-columns: 1fr 120px 100px 100px 90px;
  padding: 10px 16px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase;
}
:deep(.tree-row) {
  display: grid;
  grid-template-columns: 1fr 120px 100px 100px 90px;
  align-items: center;
  padding: 10px 16px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 13px;
}
:deep(.tree-row:hover) { background: #f8fafc; }
:deep(.tree-name) { font-weight: 500; }
:deep(.tree-slug) { font-family: monospace; font-size: 12px; color: #94a3b8; }
:deep(.tree-count) { color: #64748b; font-size: 12px; }
:deep(.tree-date) { color: #64748b; font-size: 12px; }
:deep(.tree-indent) { color: #94a3b8; margin-right: 4px; }

/* Form */
.form { display: flex; flex-direction: column; gap: 14px; }
.field { display: flex; flex-direction: column; gap: 5px; }
.field label { font-size: 13px; font-weight: 600; color: #374151; }
.input { padding: 8px 12px; border: 1.5px solid #e2e8f0; border-radius: 7px; font-size: 13px; outline: none; }
.input:focus { border-color: #3b82f6; }
.textarea { resize: vertical; font-family: inherit; }
.form-error { background: #fee2e2; padding: 8px 12px; border-radius: 6px; font-size: 13px; color: #dc2626; }
.confirm-text { color: #64748b; font-size: 14px; }

.btn-primary { padding: 8px 18px; background: #1e3a8a; color: #fff; border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer; }
.btn-primary:hover:not(:disabled) { background: #1d4ed8; }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-secondary { padding: 8px 18px; background: #f1f5f9; color: #475569; border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer; }
.btn-danger { padding: 8px 18px; background: #dc2626; color: #fff; border: none; border-radius: 7px; font-size: 14px; font-weight: 600; cursor: pointer; }
.loading-state { padding: 24px; text-align: center; color: #94a3b8; }
.empty-state { padding: 40px; text-align: center; color: #94a3b8; font-size: 14px; }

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
</style>
