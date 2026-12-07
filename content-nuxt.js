/* Teil 2: Nuxt für Next.js-Entwickler:innen + Teil 3: Praxis */
window.COURSE.sessions.push(
  /* ------------------------------------------------------------------ */
  {
    id: 'nuxt-overview',
    group: 'nuxt',
    title: 'Nuxt vs. Next: Architektur & Projektstruktur',
    minutes: 15,
    tags: ['nuxt 4', 'next', 'rsc', 'server components', 'nitro', 'auto-imports', 'struktur', 'app router'],
    tldr: `Nuxt ist für Vue, was Next für React ist – mit einem wichtigen Unterschied: Es gibt <strong>keine React Server Components</strong>. Alle Komponenten rendern auf dem Server <em>und</em> hydrieren im Client („universal rendering“). Dazu kommen <strong>Auto-Imports</strong> und die Server-Engine <strong>Nitro</strong>.`,
    points: [
      `<strong>Kein „use client“ / „use server“:</strong> Jede Komponente ist (in RSC-Begriffen) eine Client-Komponente, die zusätzlich per SSR vorgerendert wird. Daten lädst du mit Composables (<code>useFetch</code>), deren Ergebnis im HTML-Payload an den Client übergeben wird.`,
      `<strong>Auto-Imports:</strong> Vue-APIs (<code>ref</code>, <code>computed</code>), Nuxt-Composables, alles aus <code>composables/</code> und <code>utils/</code> sowie alle Komponenten aus <code>components/</code> sind ohne Import verfügbar. Typen werden in <code>.nuxt/</code> generiert.`,
      `<strong>Nitro</strong> ist der Server (basiert auf h3): API-Routen, Middleware, Storage, Caching und Deploy-Presets für Node, Vercel, Netlify, Cloudflare, Bun, Deno …`,
      `<strong>Nuxt 4 Struktur:</strong> App-Code liegt in <code>app/</code>, Server-Code in <code>server/</code>, geteilter Code in <code>shared/</code>; <code>nuxt.config.ts</code> und <code>public/</code> im Root.`,
      `<strong>Ökosystem über Module:</strong> Viele Dinge, die bei Next eingebaut sind (Image, Fonts), kommen als offizielle Module (<code>@nuxt/image</code>, <code>@nuxt/fonts</code>) – Installation via <code>npx nuxt module add image</code>.`,
      `<strong>Start:</strong> <code>npm create nuxt@latest my-app</code>, dann <code>npm run dev</code>. Nuxt DevTools sind eingebaut (Shift + Alt + D).`
    ],
    table: {
      head: ['Next.js (App Router)', 'Nuxt 4', 'Hinweis'],
      rows: [
        ['<code>app/layout.tsx</code> (Root)', '<code>app/app.vue</code> + <code>app/layouts/default.vue</code>', 'app.vue ist der Einstiegspunkt'],
        ['<code>app/page.tsx</code>', '<code>app/pages/index.vue</code>', ''],
        ['<code>app/blog/[slug]/page.tsx</code>', '<code>app/pages/blog/[slug].vue</code>', 'Datei statt Ordner+page'],
        ['<code>app/api/users/route.ts</code>', '<code>server/api/users.ts</code>', 'Nitro Event Handler'],
        ['Server Actions', '<code>server/api/*.post.ts</code> + <code>$fetch</code>', 'Kein RPC-Äquivalent eingebaut'],
        ['<code>middleware.ts</code>', '<code>app/middleware/*.ts</code> / <code>server/middleware/</code>', 'Route- vs. Server-Middleware'],
        ['<code>next.config.js</code>', '<code>nuxt.config.ts</code>', ''],
        ['<code>NEXT_PUBLIC_*</code> env', '<code>runtimeConfig.public</code> / <code>NUXT_PUBLIC_*</code>', ''],
        ['<code>next/link</code>', '<code>&lt;NuxtLink&gt;</code>', 'mit Prefetching'],
        ['<code>next/image</code>', '<code>&lt;NuxtImg&gt;</code>', 'Modul @nuxt/image'],
        ['<code>metadata</code> / <code>generateMetadata</code>', '<code>useSeoMeta()</code> / <code>useHead()</code>', ''],
        ['<code>error.tsx</code> / <code>not-found.tsx</code>', '<code>app/error.vue</code> / <code>createError()</code>', ''],
        ['<code>loading.tsx</code>', '<code>&lt;NuxtLoadingIndicator&gt;</code> / <code>status</code> von useFetch', 'kein 1:1-Pendant']
      ]
    },
    compare: [
      {
        title: 'Typische Projektstruktur',
        left: { label: 'Next.js', lang: 'plaintext', code: `my-next-app/
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ blog/[slug]/page.tsx
│  └─ api/users/route.ts
├─ components/
├─ lib/
├─ public/
├─ middleware.ts
└─ next.config.js` },
        right: { label: 'Nuxt 4', lang: 'plaintext', code: `my-nuxt-app/
├─ app/
│  ├─ app.vue
│  ├─ pages/index.vue
│  ├─ pages/blog/[slug].vue
│  ├─ layouts/default.vue
│  ├─ components/      ← auto-import
│  ├─ composables/     ← auto-import
│  ├─ utils/           ← auto-import
│  ├─ middleware/
│  └─ plugins/
├─ server/
│  ├─ api/users.ts     → /api/users
│  └─ utils/           ← auto-import (server)
├─ shared/             ← App & Server
├─ public/
└─ nuxt.config.ts` }
      },
      {
        title: 'Auto-Imports',
        left: { label: 'Next.js', lang: 'jsx', code: `'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/format'

export default function Page() {
  const [n, setN] = useState(1)
  return <Button>{formatPrice(n * 9.9)}</Button>
}` },
        right: { label: 'Nuxt', lang: 'vue', code: `<!-- app/pages/index.vue -->
<script setup lang="ts">
// ref, Button (components/ui/Button.vue → <UiButton>)
// und formatPrice (utils/format.ts) – alles auto-importiert
const n = ref(1)
</script>

<template>
  <UiButton>{{ formatPrice(n * 9.9) }}</UiButton>
</template>` },
        note: `Komponenten in Unterordnern bekommen den Pfad als Präfix: <code>components/ui/Button.vue</code> → <code>&lt;UiButton&gt;</code>. Explizite Imports aus <code>#imports</code> bzw. <code>#components</code> sind trotzdem möglich.`
      }
    ],
    pitfalls: [
      `Erwarte keine Server-only-Komponenten: Code in <code>&lt;script setup&gt;</code> läuft auf dem Server <strong>und</strong> im Browser. Geheimnisse und DB-Zugriffe gehören in <code>server/</code>.`,
      `Nicht alle Verzeichnisse werden auto-importiert: <code>composables/</code> und <code>utils/</code> standardmäßig nur auf oberster Ebene (Unterordner per Config).`,
      `Bei älteren Tutorials (Nuxt 3) liegen <code>pages/</code>, <code>components/</code> usw. im Root statt in <code>app/</code> – Konzepte sind ansonsten identisch.`
    ],
    quiz: [
      { q: 'Wo läuft der Code in <code>&lt;script setup&gt;</code> einer Nuxt-Seite bei SSR?', options: ['Nur auf dem Server (wie RSC)', 'Nur im Browser', 'Auf dem Server beim Rendern und im Browser bei der Hydration'], answer: 2, explain: 'Universal Rendering: Komponenten sind isomorph. useFetch & Co. sorgen dafür, dass Daten nicht doppelt geladen werden.' },
      { q: 'Wie heißt die Server-Engine von Nuxt?', options: ['Turbopack', 'Nitro', 'Vinxi'], answer: 1, explain: 'Nitro (auf Basis von h3) stellt server/api, Middleware, Storage und Deploy-Presets bereit.' },
      { q: 'Welche Komponente ersetzt <code>next/link</code>?', options: ['<code>&lt;RouterLink&gt;</code>', '<code>&lt;NuxtLink&gt;</code>', '<code>&lt;a v-link&gt;</code>'], answer: 1, explain: 'NuxtLink basiert auf RouterLink, erkennt externe Links und prefetcht automatisch.' }
    ],
    links: [
      { label: 'Nuxt: Introduction', url: 'https://nuxt.com/docs/getting-started/introduction', lang: 'EN' },
      { label: 'Nuxt: Directory Structure', url: 'https://nuxt.com/docs/guide/directory-structure', lang: 'EN' },
      { label: 'Nuxt: Auto-imports', url: 'https://nuxt.com/docs/guide/concepts/auto-imports', lang: 'EN' },
      { label: 'Nuxt Starter direkt im Browser (nuxt.new)', url: 'https://nuxt.new/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Nuxt Lifecycle', url: 'https://nuxt.com/docs/guide/concepts/nuxt-lifecycle' },
      { label: 'Upgrade Guide Nuxt 3 → 4 (Struktur-Unterschiede)', url: 'https://nuxt.com/docs/getting-started/upgrade' },
      { label: 'Nitro Doku', url: 'https://nitro.build/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'nuxt-routing',
    group: 'nuxt',
    title: 'Routing, Layouts & Middleware',
    minutes: 15,
    tags: ['pages', 'routing', 'layouts', 'nuxtpage', 'nuxtlink', 'middleware', 'navigateto', 'dynamic routes', 'definepagemeta'],
    tldr: `Dateibasiertes Routing in <code>app/pages/</code> – aber pro Route eine <strong>Datei</strong> statt eines Ordners mit <code>page.tsx</code>. Layouts sind eigene Komponenten in <code>app/layouts/</code> und werden per <code>definePageMeta</code> gewählt.`,
    points: [
      `<strong>Dynamische Segmente:</strong> <code>[id].vue</code>, optional <code>[[id]].vue</code>, Catch-all <code>[...slug].vue</code>. Ordner in Klammern <code>(marketing)/</code> sind Route-Gruppen ohne URL-Segment.`,
      `<strong><code>app.vue</code></strong> rendert die aktuelle Seite mit <code>&lt;NuxtPage /&gt;</code> und (optional) Layouts mit <code>&lt;NuxtLayout&gt;</code>.`,
      `<strong>Layouts:</strong> <code>layouts/default.vue</code> mit <code>&lt;slot /&gt;</code>. Andere Layouts: <code>definePageMeta({ layout: 'admin' })</code>. Anders als in Next werden Layouts <em>nicht</em> automatisch über die Ordnerhierarchie verschachtelt.`,
      `<strong>Verschachtelte Routen:</strong> <code>pages/users.vue</code> + <code>pages/users/[id].vue</code> – der Elternteil braucht ein eigenes <code>&lt;NuxtPage /&gt;</code>.`,
      `<strong>Route lesen/navigieren:</strong> <code>useRoute().params.id</code>, <code>useRouter()</code>, <code>navigateTo('/login')</code> (funktioniert in Komponenten, Middleware und auf dem Server als Redirect).`,
      `<strong>Route-Middleware</strong> (<code>app/middleware/auth.ts</code>): läuft vor der Navigation – beim initialen Request auf dem Server, danach im Client. Global mit Suffix <code>.global.ts</code>. Für echte HTTP-Middleware gibt es <code>server/middleware/</code>.`,
      `Unter der Haube steckt <strong>Vue Router</strong> – dessen Konzepte (Guards, <code>meta</code>) gelten weiter.`
    ],
    compare: [
      {
        title: 'Dynamische Seite',
        left: { label: 'Next.js', lang: 'jsx', code: `// app/users/[id]/page.tsx
export default async function UserPage({ params }) {
  const { id } = await params
  return <h1>User {id}</h1>
}` },
        right: { label: 'Nuxt', lang: 'vue', code: `<!-- app/pages/users/[id].vue -->
<script setup lang="ts">
const route = useRoute()
// reaktiv – ändert sich bei Navigation /users/1 → /users/2
</script>

<template>
  <h1>User {{ route.params.id }}</h1>
  <NuxtLink to="/users/2">Nächster</NuxtLink>
</template>` }
      },
      {
        title: 'Layout + Auth-Middleware',
        left: { label: 'Next.js', lang: 'javascript', code: `// app/dashboard/layout.tsx
export default function DashboardLayout({ children }) {
  return <div className="dash"><Sidebar />{children}</div>
}

// middleware.ts
export function middleware(req) {
  if (!req.cookies.get('token'))
    return NextResponse.redirect(new URL('/login', req.url))
}
export const config = { matcher: '/dashboard/:path*' }` },
        right: { label: 'Nuxt', lang: 'vue', code: `<!-- app/layouts/dashboard.vue -->
<template>
  <div class="dash"><Sidebar /><slot /></div>
</template>

<!-- app/pages/dashboard/index.vue -->
<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'auth' })
</script>

// app/middleware/auth.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const token = useCookie('token')
  if (!token.value) return navigateTo('/login')
})` },
        note: `<code>app.vue</code> braucht dafür: <code>&lt;NuxtLayout&gt;&lt;NuxtPage /&gt;&lt;/NuxtLayout&gt;</code>.`
      }
    ],
    pitfalls: [
      `<code>definePageMeta</code> ist für Routing-Metadaten (Layout, Middleware, Name, Transition) – <strong>nicht</strong> für <code>&lt;title&gt;</code>/Meta-Tags. Dafür <code>useSeoMeta</code>/<code>useHead</code>.`,
      `Route-Middleware läuft bei Client-Navigation im Browser – sie ersetzt keine Server-seitige Autorisierung deiner API-Routen.`,
      `Wenn dieselbe Seitenkomponente bei Param-Wechsel wiederverwendet wird, läuft setup nicht neu – reagiere auf <code>route.params</code> (z.&nbsp;B. via reaktiver URL in <code>useFetch</code>).`
    ],
    quiz: [
      { q: 'Welche Datei erzeugt die Route <code>/blog/:slug</code>?', options: ['<code>app/pages/blog/[slug]/page.vue</code>', '<code>app/pages/blog/[slug].vue</code>', '<code>app/routes/blog.$slug.vue</code>'], answer: 1, explain: 'In Nuxt ist die Datei selbst die Route.' },
      { q: 'Wie wählt eine Seite das Layout <code>admin</code>?', options: ['<code>export const layout = \'admin\'</code>', '<code>definePageMeta({ layout: \'admin\' })</code>', 'Ordner <code>(admin)</code>'], answer: 1, explain: 'definePageMeta ist ein Compiler-Makro für Seiten-Metadaten.' },
      { q: 'Wo läuft eine Nuxt-Route-Middleware?', options: ['Nur am Edge', 'Beim ersten Request auf dem Server, bei Client-Navigation im Browser', 'Nur im Browser'], answer: 1, explain: 'Für reine Server-Logik pro HTTP-Request gibt es server/middleware.' }
    ],
    links: [
      { label: 'Nuxt: Routing', url: 'https://nuxt.com/docs/getting-started/routing', lang: 'EN' },
      { label: 'Nuxt: Views (app.vue, Layouts, Pages)', url: 'https://nuxt.com/docs/getting-started/views', lang: 'EN' },
      { label: 'Directory: pages', url: 'https://nuxt.com/docs/guide/directory-structure/app/pages', lang: 'EN' },
      { label: 'Directory: middleware', url: 'https://nuxt.com/docs/guide/directory-structure/app/middleware', lang: 'EN' }
    ],
    deeper: [
      { label: 'navigateTo API', url: 'https://nuxt.com/docs/api/utils/navigate-to' },
      { label: 'definePageMeta API', url: 'https://nuxt.com/docs/api/utils/define-page-meta' },
      { label: 'Vue Router Guide', url: 'https://router.vuejs.org/guide/' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'nuxt-data-fetching',
    group: 'nuxt',
    title: 'Data Fetching: useFetch, useAsyncData, $fetch',
    minutes: 20,
    tags: ['usefetch', 'useasyncdata', '$fetch', 'ofetch', 'ssr', 'payload', 'server components', 'usestate', 'refresh'],
    tldr: `Statt <code>async</code> Server Components nutzt du in Nuxt <code>await useFetch('/api/…')</code> im <code>&lt;script setup&gt;</code>. Auf dem Server wird geladen, das Ergebnis im Payload an den Client übergeben – <strong>kein doppelter Request bei der Hydration</strong>. Für Aktionen (Klick, Submit) nimmst du <code>$fetch</code>.`,
    points: [
      `<strong><code>useFetch(url, opts)</code></strong> = <code>useAsyncData</code> + <code>$fetch</code>. Liefert <code>{ data, status, error, refresh, clear }</code> – alles refs. <code>status</code>: <code>'idle' | 'pending' | 'success' | 'error'</code>.`,
      `<strong><code>useAsyncData(key, () =&gt; …)</code></strong> für beliebige async Logik (SDKs, mehrere Requests, CMS-Clients).`,
      `<strong><code>$fetch</code></strong> (ofetch) für Event-Handler, Mutationen und in <code>server/</code>. Nicht alleine in setup für initiale Daten verwenden → sonst Fetch auf Server <em>und</em> Client.`,
      `<strong>Reaktive Parameter:</strong> Übergibst du refs/Getter in URL oder <code>query</code>, lädt <code>useFetch</code> automatisch neu (≈ SWR/React Query-Feeling). Weitere Optionen: <code>lazy</code>, <code>server: false</code>, <code>pick</code>, <code>transform</code>, <code>default</code>, <code>watch</code>.`,
      `<strong>Typisiert:</strong> Für eigene <code>server/api</code>-Routen leitet Nuxt den Rückgabetyp automatisch ab.`,
      `<strong>Nach Mutation aktualisieren:</strong> <code>await $fetch('/api/todos', { method: 'POST', body })</code> → <code>refresh()</code> bzw. <code>refreshNuxtData('key')</code>. Das ersetzt <code>revalidatePath</code>/Server Actions.`,
      `<strong><code>useState('key', () =&gt; init)</code></strong> ist in Nuxt <em>SSR-sicherer geteilter State</em> – nicht Reacts useState! Für lokalen Komponenten-State weiterhin <code>ref</code>.`
    ],
    compare: [
      {
        title: 'Seite mit Server-Daten',
        left: { label: 'Next.js (Server Component)', lang: 'jsx', code: `// app/posts/[id]/page.tsx
export default async function Post({ params }) {
  const { id } = await params
  const post = await fetch(\`https://api.example.com/posts/\${id}\`)
    .then(r => r.json())

  return <article><h1>{post.title}</h1></article>
}` },
        right: { label: 'Nuxt', lang: 'vue', code: `<!-- app/pages/posts/[id].vue -->
<script setup lang="ts">
const route = useRoute()
const { data: post, status, error } = await useFetch(
  () => \`https://api.example.com/posts/\${route.params.id}\`
)
</script>

<template>
  <p v-if="status === 'pending'">Lädt…</p>
  <p v-else-if="error">Fehler: {{ error.message }}</p>
  <article v-else><h1>{{ post?.title }}</h1></article>
</template>` }
      },
      {
        title: 'Mutation',
        left: { label: 'Next.js (Server Action)', lang: 'jsx', code: `// actions.ts
'use server'
export async function addTodo(formData) {
  await db.todo.create({ data: { text: formData.get('text') } })
  revalidatePath('/todos')
}

// page.tsx
<form action={addTodo}>
  <input name="text" />
</form>` },
        right: { label: 'Nuxt', lang: 'vue', code: `// server/api/todos.post.ts
export default defineEventHandler(async (event) => {
  const { text } = await readBody(event)
  return db.todo.create({ data: { text } })
})

<!-- app/pages/todos.vue -->
<script setup lang="ts">
const { data: todos, refresh } = await useFetch('/api/todos')
const text = ref('')

async function add() {
  await $fetch('/api/todos', { method: 'POST', body: { text: text.value } })
  text.value = ''
  await refresh()
}
</script>

<template>
  <form @submit.prevent="add"><input v-model="text" /></form>
  <ul><li v-for="t in todos" :key="t.id">{{ t.text }}</li></ul>
</template>` }
      },
      {
        title: 'Suche mit reaktiver Query',
        left: { label: 'React (z. B. mit SWR)', lang: 'jsx', code: `const [q, setQ] = useState('')
const { data, isLoading } = useSWR(
  \`/api/search?q=\${encodeURIComponent(q)}\`, fetcher
)` },
        right: { label: 'Nuxt', lang: 'javascript', code: `const q = ref('')
const { data, status } = await useFetch('/api/search', {
  query: { q },      // ref → refetch bei jeder Änderung
  lazy: true,        // Navigation nicht blockieren
  default: () => []
})` }
      }
    ],
    pitfalls: [
      `<code>const data = await $fetch(...)</code> direkt in setup = doppelter Request (Server + Client) und Hydration-Mismatch-Risiko. Für initiale Daten immer <code>useFetch</code>/<code>useAsyncData</code>.`,
      `<code>useFetch</code> ist ein Composable: nur in setup, Plugins oder Route-Middleware aufrufen – nicht in einem Click-Handler.`,
      `<code>data</code> ist ein ref: im Script <code>data.value</code>. In Nuxt 4 ist der Startwert <code>undefined</code> (Nuxt 3: <code>null</code>).`,
      `Gleiche Keys teilen sich Daten: zwei <code>useAsyncData('user', …)</code> mit unterschiedlicher Logik kollidieren.`
    ],
    quiz: [
      { q: 'Warum soll man für initiale Seitendaten nicht nur <code>await $fetch()</code> in setup aufrufen?', options: ['$fetch funktioniert auf dem Server nicht', 'Die Daten würden auf Server und Client geladen (kein Payload-Transfer)', '$fetch kann kein JSON'], answer: 1, explain: 'useFetch/useAsyncData speichern das Ergebnis im Nuxt-Payload, sodass der Client bei der Hydration nicht erneut lädt.' },
      { q: 'Was ist <code>useState</code> in Nuxt?', options: ['Dasselbe wie React useState', 'SSR-sicherer, per Key geteilter reaktiver State', 'Ein Alias für Pinia'], answer: 1, explain: 'useState(key, init) teilt State zwischen Komponenten und überträgt ihn vom Server an den Client.' },
      { q: 'Wie aktualisierst du Daten von useFetch nach einem POST?', options: ['<code>revalidatePath()</code>', '<code>refresh()</code> aus dem useFetch-Ergebnis oder <code>refreshNuxtData()</code>', 'Seite neu laden'], answer: 1, explain: 'refresh() führt den Request erneut aus.' }
    ],
    links: [
      { label: 'Nuxt: Data Fetching', url: 'https://nuxt.com/docs/getting-started/data-fetching', lang: 'EN' },
      { label: 'API: useFetch', url: 'https://nuxt.com/docs/api/composables/use-fetch', lang: 'EN' },
      { label: 'API: useAsyncData', url: 'https://nuxt.com/docs/api/composables/use-async-data', lang: 'EN' },
      { label: 'API: $fetch', url: 'https://nuxt.com/docs/api/utils/dollarfetch', lang: 'EN' },
      { label: 'Nuxt: State Management (useState)', url: 'https://nuxt.com/docs/getting-started/state-management', lang: 'EN' }
    ],
    deeper: [
      { label: 'Payload & getCachedData (Client-Caching)', url: 'https://nuxt.com/docs/api/composables/use-async-data' },
      { label: 'ofetch (der Fetch-Client hinter $fetch)', url: 'https://github.com/unjs/ofetch' },
      { label: 'Pinia Colada / TanStack Query for Vue', url: 'https://tanstack.com/query/latest/docs/framework/vue/overview' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'nuxt-server',
    group: 'nuxt',
    title: 'Server-Routen mit Nitro',
    minutes: 10,
    tags: ['server', 'api', 'nitro', 'h3', 'route handler', 'defineeventhandler', 'readbody', 'createerror'],
    tldr: `<code>server/api/hello.ts</code> wird zu <code>/api/hello</code>. Jede Datei exportiert einen <code>defineEventHandler</code>. Die HTTP-Methode steckt im Dateinamen: <code>users.post.ts</code>.`,
    points: [
      `<strong>Handler:</strong> <code>export default defineEventHandler(async (event) =&gt; { … })</code> – Rückgabewert wird automatisch als JSON serialisiert.`,
      `<strong>Request-Helfer (h3, auto-importiert):</strong> <code>getRouterParam(event, 'id')</code>, <code>getQuery(event)</code>, <code>readBody(event)</code>, <code>readValidatedBody(event, schema.parse)</code>, <code>getCookie</code>, <code>setCookie</code>, <code>getHeader</code>.`,
      `<strong>Fehler:</strong> <code>throw createError({ statusCode: 404, statusMessage: 'Not found' })</code>.`,
      `<strong>Verzeichnisse:</strong> <code>server/api/</code> (Präfix /api), <code>server/routes/</code> (ohne Präfix, z.&nbsp;B. <code>sitemap.xml.ts</code>), <code>server/middleware/</code> (jeder Request), <code>server/plugins/</code>, <code>server/utils/</code> (auto-import).`,
      `<strong>Extras:</strong> <code>useStorage()</code> (KV-Abstraktion), <code>defineCachedEventHandler</code> (Caching), <code>useRuntimeConfig(event)</code> für Secrets.`,
      `Aufruf aus der App per <code>useFetch('/api/…')</code>/<code>$fetch</code> – bei SSR wird der Handler <em>direkt</em> aufgerufen, ohne echten HTTP-Roundtrip.`
    ],
    compare: [
      {
        title: 'GET mit Parameter',
        left: { label: 'Next.js Route Handler', lang: 'typescript', code: `// app/api/users/[id]/route.ts
export async function GET(req: Request, { params }) {
  const { id } = await params
  const user = await db.user.find(id)
  if (!user)
    return Response.json({ error: 'Not found' }, { status: 404 })
  return Response.json(user)
}` },
        right: { label: 'Nuxt / Nitro', lang: 'typescript', code: `// server/api/users/[id].get.ts
export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const user = await db.user.find(id)
  if (!user)
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return user // → JSON
})` }
      },
      {
        title: 'Validierter POST-Body (mit zod)',
        left: { label: 'Next.js', lang: 'typescript', code: `export async function POST(req: Request) {
  const body = Schema.parse(await req.json())
  return Response.json(await db.user.create(body), { status: 201 })
}` },
        right: { label: 'Nuxt / Nitro', lang: 'typescript', code: `// server/api/users.post.ts
import { z } from 'zod'
const Schema = z.object({ name: z.string().min(1) })

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, Schema.parse)
  setResponseStatus(event, 201)
  return db.user.create(body)
})` }
      }
    ],
    pitfalls: [
      `Code in <code>server/</code> hat keinen Zugriff auf Vue/Nuxt-App-Composables (<code>useRoute</code> etc.) – nur Nitro/h3-Utilities.`,
      `Geteilte Typen/Utils für App <em>und</em> Server gehören in <code>shared/</code> (Nuxt 4).`
    ],
    quiz: [
      { q: 'Welche Datei bedient <code>DELETE /api/posts/42</code>?', options: ['<code>server/api/posts/[id].delete.ts</code>', '<code>app/api/posts/[id]/route.ts</code>', '<code>server/routes/delete/posts.ts</code>'], answer: 0, explain: 'Methoden-Suffix im Dateinamen; ohne Suffix reagiert der Handler auf alle Methoden.' },
      { q: 'Wie gibst du in einem Nitro-Handler einen 404 zurück?', options: ['<code>return 404</code>', '<code>throw createError({ statusCode: 404 })</code>', '<code>notFound()</code>'], answer: 1, explain: 'createError erzeugt einen H3Error mit Statuscode.' }
    ],
    links: [
      { label: 'Nuxt: Server', url: 'https://nuxt.com/docs/getting-started/server', lang: 'EN' },
      { label: 'Directory: server', url: 'https://nuxt.com/docs/guide/directory-structure/server', lang: 'EN' },
      { label: 'h3 Utilities', url: 'https://h3.dev/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Nitro: Storage Layer', url: 'https://nitro.build/guide/storage' },
      { label: 'Nitro: Cache', url: 'https://nitro.build/guide/cache' },
      { label: 'nuxt-auth-utils (Sessions & OAuth)', url: 'https://github.com/atinux/nuxt-auth-utils' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'nuxt-rendering',
    group: 'nuxt',
    title: 'Rendering-Modi, Route Rules & Hydration',
    minutes: 10,
    tags: ['ssr', 'ssg', 'isr', 'swr', 'routerules', 'prerender', 'clientonly', 'hydration', 'spa'],
    tldr: `Standard ist SSR + Hydration. Per <code>routeRules</code> in der <code>nuxt.config.ts</code> legst du <strong>pro Route</strong> fest: prerender (SSG), ISR/SWR-Caching oder reines Client-Rendering – das Pendant zu <code>revalidate</code>/<code>dynamic</code> in Next.`,
    points: [
      `<strong>Universal (Default):</strong> SSR beim ersten Request, danach SPA-Navigation.`,
      `<strong>Komplett statisch:</strong> <code>nuxt generate</code>. <strong>Komplett SPA:</strong> <code>ssr: false</code> in der Config.`,
      `<strong>Hybrid mit <code>routeRules</code>:</strong> <code>prerender: true</code>, <code>isr: 3600</code>, <code>swr: 60</code>, <code>ssr: false</code>, <code>redirect</code>, <code>headers</code>, <code>cors</code>.`,
      `<strong>Nur im Client rendern:</strong> <code>&lt;ClientOnly&gt;…&lt;/ClientOnly&gt;</code> oder Dateisuffix <code>Comp.client.vue</code>. Browser-APIs in <code>onMounted</code> oder hinter <code>if (import.meta.client)</code>.`,
      `<strong>Lazy Hydration</strong> (ab Nuxt 3.16): <code>&lt;LazyMyComp hydrate-on-visible /&gt;</code> – Präfix <code>Lazy</code> lädt Komponenten zudem per Code-Splitting.`,
      `<strong>Server Components</strong> gibt es als experimentelle „Islands“ (<code>.server.vue</code>) – nicht vergleichbar mit RSC als Standardmodell.`
    ],
    compare: [
      {
        title: 'Rendering pro Route festlegen',
        left: { label: 'Next.js', lang: 'typescript', code: `// app/page.tsx
export const dynamic = 'force-static'

// app/blog/[slug]/page.tsx
export const revalidate = 3600

// app/admin/page.tsx
'use client' // + dynamic import mit ssr:false` },
        right: { label: 'Nuxt', lang: 'typescript', code: `// nuxt.config.ts
export default defineNuxtConfig({
  routeRules: {
    '/':          { prerender: true },
    '/blog/**':   { isr: 3600 },
    '/products/**': { swr: 60 },
    '/admin/**':  { ssr: false },
    '/old-page':  { redirect: '/new-page' },
    '/api/**':    { cors: true },
  },
})` }
      },
      {
        title: 'Browser-only Widget',
        left: { label: 'Next.js', lang: 'jsx', code: `const Map = dynamic(() => import('./Map'), { ssr: false })

export default function Page() {
  return <Map />
}` },
        right: { label: 'Nuxt', lang: 'vue', code: `<template>
  <ClientOnly>
    <MapWidget />
    <template #fallback>Karte lädt…</template>
  </ClientOnly>
</template>` }
      }
    ],
    pitfalls: [
      `Hydration-Mismatches entstehen wie in Next durch <code>Date.now()</code>, <code>Math.random()</code>, <code>window</code>-Abfragen oder <code>localStorage</code> während des Renderns.`,
      `<code>isr</code>/<code>swr</code> brauchen eine Plattform, die das unterstützt (z.&nbsp;B. Vercel, Netlify) bzw. den Nitro-Cache.`
    ],
    quiz: [
      { q: 'Wie renderst du alle Routen unter <code>/admin</code> nur im Client?', options: ['<code>\'use client\'</code> in jeder Datei', '<code>routeRules: { \'/admin/**\': { ssr: false } }</code>', '<code>definePageMeta({ client: true })</code>'], answer: 1, explain: 'routeRules steuern Rendering und Caching zentral in der nuxt.config.' },
      { q: 'Was bewirkt das Präfix <code>Lazy</code> vor einem Komponentennamen (<code>&lt;LazyChart /&gt;</code>)?', options: ['Nichts', 'Die Komponente wird per dynamischem Import nachgeladen', 'Sie wird nur auf dem Server gerendert'], answer: 1, explain: 'Auto-importierte Komponenten können mit Lazy-Präfix code-gesplittet werden.' }
    ],
    links: [
      { label: 'Nuxt: Rendering Modes', url: 'https://nuxt.com/docs/guide/concepts/rendering', lang: 'EN' },
      { label: 'Nuxt: Prerendering', url: 'https://nuxt.com/docs/getting-started/prerendering', lang: 'EN' },
      { label: '<ClientOnly>', url: 'https://nuxt.com/docs/api/components/client-only', lang: 'EN' }
    ],
    deeper: [
      { label: 'Server Components / Islands', url: 'https://nuxt.com/docs/guide/directory-structure/app/components#server-components' },
      { label: 'Deployment & Presets', url: 'https://nuxt.com/docs/getting-started/deployment' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'nuxt-config-seo',
    group: 'nuxt',
    title: 'SEO, Config, Plugins & Module',
    minutes: 15,
    tags: ['seo', 'usehead', 'useseometa', 'metadata', 'runtimeconfig', 'env', 'plugins', 'modules', 'app.config'],
    tldr: `Meta-Tags setzt du mit <code>useSeoMeta()</code>/<code>useHead()</code> direkt in der Komponente. Umgebungsvariablen laufen über <code>runtimeConfig</code>. App-weite Initialisierung (≈ Provider im Root-Layout) machst du mit <strong>Plugins</strong>, Funktionalität ergänzt du über <strong>Module</strong>.`,
    points: [
      `<strong>SEO:</strong> <code>useSeoMeta({ title, description, ogImage })</code> ist typisiert; <code>useHead</code> für alles Weitere (Links, Scripts, htmlAttrs). Globale Defaults in <code>nuxt.config</code> unter <code>app.head</code>. Werte dürfen reaktiv sein (Getter).`,
      `<strong>runtimeConfig:</strong> Private Keys nur auf dem Server, <code>public</code> auch im Client. Überschreibbar zur Laufzeit per Env: <code>NUXT_API_SECRET</code>, <code>NUXT_PUBLIC_API_BASE</code>. Zugriff mit <code>useRuntimeConfig()</code>.`,
      `<strong>app.config.ts:</strong> Öffentliche, zur Build-Zeit feste Konfiguration (Theme, Feature-Flags) – reaktiv und per HMR aktualisierbar.`,
      `<strong>Plugins</strong> (<code>app/plugins/*.ts</code>): <code>defineNuxtPlugin(nuxtApp =&gt; { … })</code> – laufen beim App-Start, können Vue-Plugins registrieren oder Helfer per <code>provide</code> bereitstellen. Suffix <code>.client.ts</code>/<code>.server.ts</code> beschränkt die Umgebung.`,
      `<strong>Module</strong> erweitern Nuxt zur Build-Zeit: <code>@nuxt/image</code>, <code>@nuxt/fonts</code>, <code>@nuxt/content</code>, <code>@nuxt/ui</code>, <code>@pinia/nuxt</code>, <code>@nuxtjs/i18n</code>, <code>@nuxt/eslint</code>, <code>@nuxt/test-utils</code>, <code>@vueuse/nuxt</code>.`
    ],
    compare: [
      {
        title: 'Seiten-Metadaten',
        left: { label: 'Next.js', lang: 'typescript', code: `// app/posts/[id]/page.tsx
export async function generateMetadata({ params }) {
  const post = await getPost((await params).id)
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.cover] },
  }
}` },
        right: { label: 'Nuxt', lang: 'vue', code: `<script setup lang="ts">
const { data: post } = await useFetch(\`/api/posts/\${useRoute().params.id}\`)

useSeoMeta({
  title: () => post.value?.title,
  description: () => post.value?.excerpt,
  ogImage: () => post.value?.cover,
})
</script>` }
      },
      {
        title: 'Umgebungsvariablen',
        left: { label: 'Next.js', lang: 'typescript', code: `// .env
API_SECRET=abc
NEXT_PUBLIC_API_BASE=https://api.example.com

// Server
process.env.API_SECRET
// Client
process.env.NEXT_PUBLIC_API_BASE` },
        right: { label: 'Nuxt', lang: 'typescript', code: `// nuxt.config.ts
export default defineNuxtConfig({
  runtimeConfig: {
    apiSecret: '',               // nur Server
    public: { apiBase: '' },     // auch Client
  },
})

// .env  →  NUXT_API_SECRET=abc
//          NUXT_PUBLIC_API_BASE=https://api.example.com

const config = useRuntimeConfig()
config.public.apiBase` }
      },
      {
        title: 'App-weite Initialisierung',
        left: { label: 'Next.js', lang: 'jsx', code: `// app/providers.tsx
'use client'
export function Providers({ children }) {
  return (
    <QueryClientProvider client={qc}>
      {children}
    </QueryClientProvider>
  )
}` },
        right: { label: 'Nuxt', lang: 'typescript', code: `// app/plugins/toast.ts
import Toast from 'vue-toastification'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(Toast)
  return {
    provide: { hello: (n: string) => \`Hallo \${n}\` },
  }
})
// überall: const { $hello } = useNuxtApp()` }
      }
    ],
    pitfalls: [
      `Env-Variablen werden nur in <code>runtimeConfig</code> übernommen, wenn der Key dort deklariert ist und das Präfix <code>NUXT_</code> trägt.`,
      `Secrets nie unter <code>runtimeConfig.public</code> ablegen – das landet im Client-Bundle/Payload.`
    ],
    quiz: [
      { q: 'Wie setzt du in einer Nuxt-Seite Title und Description?', options: ['<code>export const metadata = {…}</code>', '<code>useSeoMeta({ title, description })</code>', '<code>definePageMeta({ title })</code>'], answer: 1, explain: 'useSeoMeta/useHead verwalten Head-Tags (Unhead). definePageMeta ist für Routing.' },
      { q: 'Welche Env-Variable überschreibt <code>runtimeConfig.public.apiBase</code>?', options: ['<code>NEXT_PUBLIC_API_BASE</code>', '<code>NUXT_PUBLIC_API_BASE</code>', '<code>VITE_API_BASE</code>'], answer: 1, explain: 'Präfix NUXT_, dann der Pfad in SCREAMING_SNAKE_CASE.' }
    ],
    links: [
      { label: 'Nuxt: SEO and Meta', url: 'https://nuxt.com/docs/getting-started/seo-meta', lang: 'EN' },
      { label: 'Nuxt: Configuration (runtimeConfig, app.config)', url: 'https://nuxt.com/docs/getting-started/configuration', lang: 'EN' },
      { label: 'Directory: plugins', url: 'https://nuxt.com/docs/guide/directory-structure/app/plugins', lang: 'EN' },
      { label: 'Nuxt Modules', url: 'https://nuxt.com/modules', lang: 'EN' }
    ],
    deeper: [
      { label: 'Nuxt UI (Komponentenbibliothek)', url: 'https://ui.nuxt.com/' },
      { label: 'Nuxt Content (Markdown/CMS)', url: 'https://content.nuxt.com/' },
      { label: 'Nuxt Image', url: 'https://image.nuxt.com/' },
      { label: 'Eigene Module schreiben', url: 'https://nuxt.com/docs/guide/going-further/modules' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'nuxt-errors-testing',
    group: 'nuxt',
    title: 'Fehler, Testing & Deployment',
    minutes: 10,
    tags: ['error', 'error.vue', 'createerror', 'showerror', 'nuxterrorboundary', 'vitest', 'testing', 'deployment', 'build'],
    tldr: `Fatale Fehler zeigen <code>app/error.vue</code>, lokale Fehler fängst du mit <code>&lt;NuxtErrorBoundary&gt;</code>. Getestet wird mit <strong>Vitest</strong> + <code>@vue/test-utils</code> bzw. <code>@nuxt/test-utils</code>. <code>nuxt build</code> erzeugt einen eigenständigen Server in <code>.output/</code>.`,
    points: [
      `<strong><code>createError({ statusCode, statusMessage, fatal })</code></strong> werfen – auf dem Server führt das zur Fehlerseite, im Client mit <code>fatal: true</code>.`,
      `<strong><code>app/error.vue</code></strong> bekommt die Prop <code>error</code>; mit <code>clearError({ redirect: '/' })</code> zurück zur App.`,
      `<strong><code>&lt;NuxtErrorBoundary&gt;</code></strong> ≈ React Error Boundary, mit <code>#error="{ error, clearError }"</code>-Slot. Vue-intern: <code>onErrorCaptured</code>.`,
      `<strong>Testing:</strong> Unit-Tests mit Vitest + <code>@vue/test-utils</code> (<code>mount</code>) – oder <code>@testing-library/vue</code>, wenn du RTL gewohnt bist. Nuxt-spezifisch: <code>@nuxt/test-utils</code> (<code>mountSuspended</code>, Nuxt-Umgebung).`,
      `<strong>Deployment:</strong> <code>nuxt build</code> → <code>node .output/server/index.mjs</code>. Für Plattformen erkennt Nitro den Provider oft automatisch oder du setzt <code>NITRO_PRESET</code>.`
    ],
    compare: [
      {
        title: 'Not Found & Error Boundary',
        left: { label: 'Next.js', lang: 'jsx', code: `import { notFound } from 'next/navigation'

export default async function Page({ params }) {
  const post = await getPost((await params).id)
  if (!post) notFound()
  // ...
}

// app/error.tsx
'use client'
export default function Error({ error, reset }) {
  return <button onClick={reset}>Nochmal</button>
}` },
        right: { label: 'Nuxt', lang: 'vue', code: `<script setup lang="ts">
const { data: post } = await useFetch(\`/api/posts/\${useRoute().params.id}\`)
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post nicht gefunden', fatal: true })
}
</script>

<template>
  <NuxtErrorBoundary>
    <CommentList />
    <template #error="{ error, clearError }">
      <p>{{ error.message }}</p>
      <button @click="clearError">Nochmal</button>
    </template>
  </NuxtErrorBoundary>
</template>` }
      },
      {
        title: 'Komponententest',
        left: { label: 'React Testing Library', lang: 'javascript', code: `import { render, screen, fireEvent } from '@testing-library/react'

test('zählt hoch', () => {
  render(<Counter />)
  fireEvent.click(screen.getByRole('button'))
  expect(screen.getByRole('button')).toHaveTextContent('1')
})` },
        right: { label: 'Vitest + Vue Test Utils', lang: 'javascript', code: `import { mount } from '@vue/test-utils'
import Counter from './Counter.vue'

test('zählt hoch', async () => {
  const wrapper = mount(Counter)
  await wrapper.get('button').trigger('click')
  expect(wrapper.get('button').text()).toContain('1')
})` },
        note: `DOM-Updates in Vue sind asynchron gebatcht – daher <code>await</code> bei <code>trigger</code>/<code>setValue</code>.`
      }
    ],
    pitfalls: [
      `Ohne <code>fatal: true</code> wird ein im Client geworfener <code>createError</code> keine Fehlerseite anzeigen.`,
      `Komponenten, die Nuxt-Composables nutzen, brauchen in Tests die Nuxt-Umgebung (<code>@nuxt/test-utils</code>) oder Mocks (<code>mockNuxtImport</code>).`
    ],
    quiz: [
      { q: 'Welche Datei zeigt fatale Fehler (z. B. 404/500) app-weit an?', options: ['<code>app/error.vue</code>', '<code>app/pages/_error.vue</code>', '<code>app/layouts/error.vue</code>'], answer: 0, explain: 'error.vue liegt neben app.vue und ersetzt bei fatalen Fehlern die gesamte App.' },
      { q: 'Warum braucht man bei <code>trigger(\'click\')</code> ein <code>await</code>?', options: ['Klicks sind in Vue Promises', 'DOM-Updates werden asynchron gebatcht (nextTick)', 'Ist optional ohne Effekt'], answer: 1, explain: 'trigger gibt nextTick zurück – erst danach ist das DOM aktualisiert.' }
    ],
    links: [
      { label: 'Nuxt: Error Handling', url: 'https://nuxt.com/docs/getting-started/error-handling', lang: 'EN' },
      { label: 'Nuxt: Testing', url: 'https://nuxt.com/docs/getting-started/testing', lang: 'EN' },
      { label: 'Vue: Testing Guide', url: 'https://vuejs.org/guide/scaling-up/testing.html', lang: 'EN' },
      { label: 'Nuxt: Deployment', url: 'https://nuxt.com/docs/getting-started/deployment', lang: 'EN' }
    ],
    deeper: [
      { label: 'Vue Test Utils', url: 'https://test-utils.vuejs.org/' },
      { label: 'Testing Library für Vue', url: 'https://testing-library.com/docs/vue-testing-library/intro/' },
      { label: 'Nitro Deploy-Provider', url: 'https://nitro.build/deploy' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'praxis-projekt',
    group: 'praxis',
    title: 'Mini-Projekt: Deine erste Nuxt-App',
    minutes: 90,
    tags: ['projekt', 'übung', 'praxis', 'todo', 'nuxt'],
    tldr: `Festige das Gelernte, indem du eine kleine „Leseliste“-App baust. Hake jeden Schritt ab – dein Fortschritt wird gespeichert.`,
    points: [
      `Ziel: Eine Nuxt-App mit Seitenrouting, eigener API, Datenladen, Formular, geteiltem State und SEO.`,
      `Kein Copy-Paste-Tutorial: Jeder Schritt verweist auf die passende Session. Nutze die Doku-Links, wenn du hängst.`,
      `Tipp: Lass <code>npm run dev</code> laufen und öffne die Nuxt DevTools (<kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>D</kbd>), um Routen, Komponenten, Payload und Server-Routen zu inspizieren.`
    ],
    steps: [
      { text: 'Projekt anlegen: <code>npm create nuxt@latest leseliste</code>, starten mit <code>npm run dev</code>.', ref: 'nuxt-overview' },
      { text: 'Layout <code>app/layouts/default.vue</code> mit Header + <code>&lt;slot /&gt;</code>; in <code>app.vue</code> <code>&lt;NuxtLayout&gt;&lt;NuxtPage /&gt;&lt;/NuxtLayout&gt;</code>.', ref: 'nuxt-routing' },
      { text: 'Seiten <code>pages/index.vue</code>, <code>pages/books/[id].vue</code> und <code>pages/about.vue</code> anlegen, Navigation mit <code>&lt;NuxtLink&gt;</code>.', ref: 'nuxt-routing' },
      { text: 'API: <code>server/api/books.get.ts</code> gibt eine Liste zurück (In-Memory-Array oder <code>useStorage()</code>).', ref: 'nuxt-server' },
      { text: 'API: <code>server/api/books/[id].get.ts</code> mit 404 via <code>createError</code>.', ref: 'nuxt-server' },
      { text: 'Startseite lädt die Bücher mit <code>useFetch(\'/api/books\')</code> und zeigt sie mit <code>v-for</code>, inkl. Loading- und Error-State.', ref: 'nuxt-data-fetching' },
      { text: 'Komponente <code>BookCard.vue</code> mit Props und einem benannten Slot für Aktionen.', ref: 'vue-slots' },
      { text: 'Formular mit <code>v-model</code> zum Hinzufügen; <code>server/api/books.post.ts</code> + <code>$fetch</code> + <code>refresh()</code>.', ref: 'nuxt-data-fetching' },
      { text: 'Suchfeld mit reaktivem <code>query</code>-Parameter in <code>useFetch</code> oder <code>computed</code>-Filter.', ref: 'vue-reactivity' },
      { text: 'Komponente <code>StarRating.vue</code> mit <code>defineModel()</code> bauen und nutzen.', ref: 'vue-props-emits' },
      { text: 'Composable <code>composables/useFavorites.ts</code> mit Nuxt <code>useState</code> (oder Pinia) für Favoriten über Seiten hinweg.', ref: 'vue-state' },
      { text: '<code>useSeoMeta</code> auf der Detailseite mit Buchtitel setzen.', ref: 'nuxt-config-seo' },
      { text: 'Route-Middleware <code>middleware/demo-auth.ts</code> schützt <code>/admin</code> (Cookie via <code>useCookie</code>).', ref: 'nuxt-routing' },
      { text: '<code>routeRules</code>: <code>/about</code> prerendern, <code>/admin/**</code> mit <code>ssr: false</code>.', ref: 'nuxt-rendering' },
      { text: 'Einen Vitest-Test für <code>StarRating.vue</code> schreiben.', ref: 'nuxt-errors-testing' },
      { text: '<code>npm run build</code> &amp;&amp; <code>node .output/server/index.mjs</code> – läuft? 🎉', ref: 'nuxt-errors-testing' }
    ],
    links: [
      { label: 'Nuxt Starter-Templates', url: 'https://nuxt.com/templates', lang: 'EN' },
      { label: 'Vue School – Kurse (teils kostenlos)', url: 'https://vueschool.io/', lang: 'EN' },
      { label: 'vuejs.de – deutsche Artikel & Tutorials', url: 'https://vuejs.de/artikel/', lang: 'DE' }
    ],
    deeper: [
      { label: 'Nuxt Showcase / Beispiele', url: 'https://nuxt.com/showcase' },
      { label: 'Vue Style Guide (Best Practices)', url: 'https://vuejs.org/style-guide/' }
    ]
  }
);
