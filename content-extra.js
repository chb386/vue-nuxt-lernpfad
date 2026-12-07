/* Spickzettel, Ressourcen und Live-Demos */
window.COURSE.cheatsheet = [
  {
    title: 'React → Vue',
    head: ['React', 'Vue 3 (Composition API)'],
    rows: [
      ['<code>useState(0)</code>', '<code>ref(0)</code> → <code>x.value</code>'],
      ['<code>useMemo(() =&gt; …, [deps])</code>', '<code>computed(() =&gt; …)</code>'],
      ['<code>useEffect(() =&gt; …, [])</code>', '<code>onMounted(() =&gt; …)</code>'],
      ['<code>useEffect(() =&gt; …, [a])</code>', '<code>watch(a, () =&gt; …)</code> / <code>watchEffect</code>'],
      ['Cleanup in useEffect', '<code>onUnmounted</code> / <code>onWatcherCleanup</code>'],
      ['<code>useRef</code> (DOM)', '<code>useTemplateRef(\'name\')</code> + <code>ref="name"</code>'],
      ['<code>useRef</code> (Instanzwert)', 'normale Variable in setup'],
      ['<code>useCallback</code>', 'nicht nötig'],
      ['<code>React.memo</code>', 'nicht nötig (feingranulare Updates)'],
      ['<code>useContext</code> / Provider', '<code>provide</code> / <code>inject</code>'],
      ['<code>useReducer</code> / Zustand / Redux', 'Pinia'],
      ['Custom Hook <code>useX</code>', 'Composable <code>useX</code>'],
      ['<code>props.children</code>', '<code>&lt;slot /&gt;</code>'],
      ['Render-Props', 'Scoped Slots'],
      ['Callback-Prop <code>onChange</code>', '<code>defineEmits</code> + <code>@change</code>'],
      ['controlled input', '<code>v-model</code> / <code>defineModel()</code>'],
      ['<code>{cond &amp;&amp; &lt;A/&gt;}</code>', '<code>v-if</code>'],
      ['<code>items.map(…)</code>', '<code>v-for</code>'],
      ['<code>className</code>', '<code>class</code> / <code>:class</code>'],
      ['<code>&lt;&gt;…&lt;/&gt;</code>', '<code>&lt;template&gt;</code> (oder mehrere Root-Nodes)'],
      ['<code>createPortal</code>', '<code>&lt;Teleport&gt;</code>'],
      ['<code>React.lazy</code> + <code>Suspense</code>', '<code>defineAsyncComponent</code> + <code>&lt;Suspense&gt;</code>'],
      ['Error Boundary', '<code>onErrorCaptured</code> / <code>&lt;NuxtErrorBoundary&gt;</code>'],
      ['<code>forwardRef</code> / <code>useImperativeHandle</code>', '<code>defineExpose</code> (Refs auf Komponenten funktionieren direkt)'],
      ['react-use / usehooks', 'VueUse'],
      ['React Testing Library', 'Vue Test Utils / Testing Library Vue'],
      ['React DevTools', 'Vue DevTools']
    ]
  },
  {
    title: 'Next.js → Nuxt',
    head: ['Next.js (App Router)', 'Nuxt 4'],
    rows: [
      ['<code>npx create-next-app</code>', '<code>npm create nuxt@latest</code>'],
      ['<code>app/layout.tsx</code>', '<code>app/app.vue</code> + <code>app/layouts/*.vue</code>'],
      ['<code>app/x/page.tsx</code>', '<code>app/pages/x.vue</code> (oder <code>x/index.vue</code>)'],
      ['<code>[slug]</code>, <code>[...slug]</code>, <code>[[...slug]]</code>', '<code>[slug].vue</code>, <code>[...slug].vue</code>, <code>[[slug]].vue</code>'],
      ['<code>(group)</code>', '<code>(group)</code>'],
      ['<code>{children}</code> im Layout', '<code>&lt;slot /&gt;</code> im Layout, <code>&lt;NuxtPage /&gt;</code> für Child-Routes'],
      ['<code>useParams()</code>, <code>useSearchParams()</code>', '<code>useRoute().params</code>, <code>useRoute().query</code>'],
      ['<code>useRouter().push()</code> / <code>redirect()</code>', '<code>navigateTo()</code>'],
      ['<code>&lt;Link&gt;</code>', '<code>&lt;NuxtLink&gt;</code>'],
      ['<code>&lt;Image&gt;</code>', '<code>&lt;NuxtImg&gt;</code> (@nuxt/image)'],
      ['<code>next/font</code>', '@nuxt/fonts'],
      ['Async Server Component + fetch', '<code>await useFetch()</code> / <code>useAsyncData()</code>'],
      ['Server Actions', '<code>server/api/*.post.ts</code> + <code>$fetch</code>'],
      ['<code>revalidatePath</code>', '<code>refresh()</code> / <code>refreshNuxtData()</code>'],
      ['<code>route.ts</code>', '<code>server/api/**/*.ts</code> (<code>defineEventHandler</code>)'],
      ['<code>middleware.ts</code>', '<code>app/middleware/*.ts</code> + <code>server/middleware/*.ts</code>'],
      ['<code>export const metadata</code>', '<code>useSeoMeta()</code> / <code>useHead()</code>'],
      ['<code>revalidate</code> / <code>dynamic</code>', '<code>routeRules</code> (isr, swr, prerender, ssr)'],
      ['<code>next export</code> / <code>output: \'export\'</code>', '<code>nuxt generate</code>'],
      ['<code>\'use client\'</code> + <code>ssr: false</code>', '<code>&lt;ClientOnly&gt;</code> / <code>.client.vue</code>'],
      ['<code>error.tsx</code>', '<code>&lt;NuxtErrorBoundary&gt;</code> / <code>app/error.vue</code>'],
      ['<code>notFound()</code>', '<code>throw createError({ statusCode: 404 })</code>'],
      ['<code>cookies()</code>', '<code>useCookie()</code> (App) / <code>getCookie(event)</code> (Server)'],
      ['<code>NEXT_PUBLIC_*</code>', '<code>runtimeConfig.public</code> + <code>NUXT_PUBLIC_*</code>'],
      ['<code>next.config.js</code>', '<code>nuxt.config.ts</code>'],
      ['Providers-Komponente', '<code>app/plugins/*.ts</code>'],
      ['Vercel-optimiert', 'Nitro-Presets für viele Plattformen']
    ]
  }
];

window.COURSE.resources = [
  {
    title: 'Offizielle Dokumentation',
    items: [
      { label: 'Vue.js Guide', url: 'https://vuejs.org/guide/introduction.html', lang: 'EN', note: 'Sehr gut geschrieben – mit Umschalter Options/Composition API (oben links: Composition wählen!).' },
      { label: 'Vue.js interaktives Tutorial', url: 'https://vuejs.org/tutorial/', lang: 'EN', note: '15 kurze Schritte direkt im Browser.' },
      { label: 'Vue.js Examples', url: 'https://vuejs.org/examples/', lang: 'EN' },
      { label: 'Nuxt Docs', url: 'https://nuxt.com/docs/getting-started/introduction', lang: 'EN' },
      { label: 'Pinia', url: 'https://pinia.vuejs.org/', lang: 'EN' },
      { label: 'Vue Router', url: 'https://router.vuejs.org/', lang: 'EN' }
    ]
  },
  {
    title: 'Deutschsprachig',
    items: [
      { label: 'vuejs.de – Vue.js Tutorial für Einsteiger (Vue 3.5, Composition API)', url: 'https://vuejs.de/artikel/vuejs-tutorial-deutsch-anfaenger/', lang: 'DE' },
      { label: 'vuejs.de – Artikelübersicht', url: 'https://vuejs.de/artikel/', lang: 'DE' }
    ]
  },
  {
    title: 'Kurse & Tutorials',
    items: [
      { label: 'Vue School', url: 'https://vueschool.io/', lang: 'EN', note: 'Offizieller Kurspartner, u. a. „Vue.js 3 Fundamentals“ und „Mastering Nuxt“.' },
      { label: 'Vue Mastery', url: 'https://www.vuemastery.com/', lang: 'EN' },
      { label: 'Nuxt: Video-Kurse & Lernressourcen', url: 'https://nuxt.com/video-courses', lang: 'EN' }
    ]
  },
  {
    title: 'Ausprobieren & Werkzeuge',
    items: [
      { label: 'Vue SFC Playground', url: 'https://play.vuejs.org/', lang: 'EN' },
      { label: 'nuxt.new – Nuxt-Starter in StackBlitz/CodeSandbox', url: 'https://nuxt.new/', lang: 'EN' },
      { label: 'VueUse', url: 'https://vueuse.org/', lang: 'EN' },
      { label: 'Nuxt Modules', url: 'https://nuxt.com/modules', lang: 'EN' },
      { label: 'Vue DevTools', url: 'https://devtools.vuejs.org/', lang: 'EN' },
      { label: 'Nuxt UI', url: 'https://ui.nuxt.com/', lang: 'EN' }
    ]
  },
  {
    title: 'Für React-Umsteiger:innen besonders hilfreich',
    items: [
      { label: 'Composition API FAQ – Vergleich mit React Hooks', url: 'https://vuejs.org/guide/extras/composition-api-faq.html#comparison-with-react-hooks', lang: 'EN' },
      { label: 'Vue Ways of Rendering / Rendering Mechanism', url: 'https://vuejs.org/guide/extras/rendering-mechanism.html', lang: 'EN' },
      { label: 'Nuxt Rendering Concepts', url: 'https://nuxt.com/docs/guide/concepts/rendering', lang: 'EN' }
    ]
  }
];

/* Live-Demos: laufen mit dem Vue-Global-Build vom CDN direkt auf der Seite.
   "source" wird angezeigt, "create(Vue)" liefert die tatsächlich gemountete App. */
window.COURSE.demos = {
  reactivity: {
    title: 'Live: ref & computed',
    source: `<script setup>
import { ref, computed } from 'vue'

const todos = ref([
  { id: 1, text: 'Vue lernen', done: true },
  { id: 2, text: 'Nuxt lernen', done: false },
])
const showDone = ref(true)
const visible = computed(() =>
  todos.value.filter(t => showDone.value || !t.done))
const openCount = computed(() =>
  todos.value.filter(t => !t.done).length)
</script>

<template>
  <label><input type="checkbox" v-model="showDone"> Erledigte zeigen</label>
  <ul>
    <li v-for="t in visible" :key="t.id">
      <input type="checkbox" v-model="t.done"> {{ t.text }}
    </li>
  </ul>
  <p>Offen: {{ openCount }}</p>
</template>`,
    create(Vue) {
      const { ref, computed } = Vue;
      return {
        setup() {
          const todos = ref([
            { id: 1, text: 'Vue lernen', done: true },
            { id: 2, text: 'Nuxt lernen', done: false }
          ]);
          const showDone = ref(true);
          const visible = computed(() => todos.value.filter(t => showDone.value || !t.done));
          const openCount = computed(() => todos.value.filter(t => !t.done).length);
          return { todos, showDone, visible, openCount };
        },
        template: `
          <label><input type="checkbox" v-model="showDone"> Erledigte zeigen</label>
          <ul>
            <li v-for="t in visible" :key="t.id">
              <label><input type="checkbox" v-model="t.done"> {{ t.text }}</label>
            </li>
          </ul>
          <p>Offen: <strong>{{ openCount }}</strong></p>`
      };
    }
  },
  template: {
    title: 'Live: Direktiven',
    source: `<script setup>
import { ref } from 'vue'
const text = ref('')
const todos = ref([])
const big = ref(false)
function add() {
  if (!text.value) return
  todos.value.push({ id: Date.now(), text: text.value })
  text.value = ''
}
</script>

<template>
  <form @submit.prevent="add">
    <input v-model.trim="text" placeholder="Neues Todo + Enter" />
    <button :disabled="!text">Add</button>
  </form>
  <label><input type="checkbox" v-model="big"> groß</label>
  <p v-if="todos.length === 0">Noch nichts zu tun</p>
  <ul v-else :class="{ big }">
    <li v-for="(t, i) in todos" :key="t.id">
      {{ i + 1 }}. {{ t.text }}
      <button @click="todos.splice(i, 1)">✕</button>
    </li>
  </ul>
</template>`,
    create(Vue) {
      const { ref } = Vue;
      return {
        setup() {
          const text = ref('');
          const todos = ref([]);
          const big = ref(false);
          function add() {
            if (!text.value) return;
            todos.value.push({ id: Date.now(), text: text.value });
            text.value = '';
          }
          return { text, todos, big, add };
        },
        template: `
          <form @submit.prevent="add">
            <input v-model.trim="text" placeholder="Neues Todo + Enter" />
            <button :disabled="!text">Add</button>
          </form>
          <label><input type="checkbox" v-model="big"> groß</label>
          <p v-if="todos.length === 0">Noch nichts zu tun</p>
          <ul v-else :class="{ big }">
            <li v-for="(t, i) in todos" :key="t.id">
              {{ i + 1 }}. {{ t.text }}
              <button @click="todos.splice(i, 1)">✕</button>
            </li>
          </ul>`
      };
    }
  },
  watch: {
    title: 'Live: watch vs. watchEffect',
    source: `<script setup>
import { ref, watch, watchEffect } from 'vue'

const query = ref('vue')
const log = ref([])

watch(query, (neu, alt) => {
  log.value.unshift(\`watch: "\${alt}" → "\${neu}"\`)
})

watchEffect(() => {
  // läuft sofort + bei jeder Änderung von query
  document.title = \`Suche: \${query.value}\`
})
</script>

<template>
  <input v-model="query" />
  <ol><li v-for="(l, i) in log.slice(0, 5)" :key="i">{{ l }}</li></ol>
</template>`,
    create(Vue) {
      const { ref, watch, watchEffect, onUnmounted } = Vue;
      return {
        setup() {
          const query = ref('vue');
          const log = ref([]);
          const original = document.title;
          watch(query, (neu, alt) => { log.value.unshift(`watch: "${alt}" → "${neu}"`); });
          watchEffect(() => { document.title = `Suche: ${query.value}`; });
          onUnmounted(() => { document.title = original; });
          return { query, log };
        },
        template: `
          <input v-model="query" />
          <p class="muted">Schau auf den Tab-Titel – watchEffect aktualisiert ihn sofort.</p>
          <ol><li v-for="(l, i) in log.slice(0, 5)" :key="i">{{ l }}</li></ol>`
      };
    }
  }
};
