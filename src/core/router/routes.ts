import type { RouteRecordRaw } from 'vue-router'
import type { Role } from '@/types/enums'

declare module 'vue-router' {
  interface RouteMeta {
    layout?: 'auth' | 'owner' | 'admin'
    roles?: Role[]
    title?: string
  }
}

type Page = () => Promise<unknown>
const page =
  (layout: 'owner' | 'admin') =>
  (path: string, title: string, component: Page): RouteRecordRaw => ({
    path,
    component,
    meta: { layout, title, roles: [layout === 'owner' ? 'Owner' : 'SuperAdmin'] },
  })
const owner = page('owner')
const admin = page('admin')

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/features/auth/pages/LoginPage.vue'),
    meta: { layout: 'auth', title: 'Masuk' },
  },
  {
    path: '/change-password',
    name: 'change-password',
    component: () => import('@/features/auth/pages/ChangePasswordPage.vue'),
    meta: { layout: 'auth', title: 'Ganti password' },
  },
  // Guard mengganti "/" dengan beranda sesuai peran.
  { path: '/', name: 'home', component: { render: () => null } },
  owner('/dashboard', 'Ringkasan', () => import('@/features/dashboard/pages/DashboardPage.vue')),
  owner('/slips', 'Riwayat Nota', () => import('@/features/slips/pages/SlipListPage.vue')),
  owner('/slips/:id', 'Detail Nota', () => import('@/features/slips/pages/SlipDetailPage.vue')),
  owner('/items', 'Barang', () => import('@/features/items/pages/ItemListPage.vue')),
  owner('/contacts', 'Kontak', () => import('@/features/contacts/pages/ContactListPage.vue')),
  owner(
    '/business',
    'Profil Usaha',
    () => import('@/features/business/pages/BusinessProfilePage.vue'),
  ),
  admin(
    '/admin/businesses',
    'Daftar Usaha',
    () => import('@/features/admin/pages/BusinessListPage.vue'),
  ),
  admin(
    '/admin/businesses/:id',
    'Detail Usaha',
    () => import('@/features/admin/pages/BusinessDetailPage.vue'),
  ),
  admin('/admin/users', 'Daftar Pengguna', () => import('@/features/admin/pages/UserListPage.vue')),
  // Route usulan (KOMPONEN.md), belum ada di PDF.
  admin(
    '/admin/templates',
    'Template Usaha',
    () => import('@/features/admin/pages/TemplateListPage.vue'),
  ),
  admin(
    '/admin/templates/:id',
    'Ubah Template',
    () => import('@/features/admin/pages/TemplateEditPage.vue'),
  ),
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/features/NotFoundPage.vue'),
    meta: { title: 'Halaman tidak ditemukan' },
  },
]
