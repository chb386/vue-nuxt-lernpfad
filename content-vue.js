/* Teil 1: Vue.js Grundlagen – Inhalte für React-Entwickler:innen */
window.COURSE = window.COURSE || { groups: [], sessions: [] };

window.COURSE.groups.push(
  { id: 'vue', title: 'Teil 1 · Vue.js für React-Devs', short: 'Vue', color: 'var(--vue)' },
  { id: 'nuxt', title: 'Teil 2 · Nuxt für Next-Devs', short: 'Nuxt', color: 'var(--nuxt)' },
  { id: 'praxis', title: 'Teil 3 · Praxis', short: 'Praxis', color: 'var(--accent)' }
);

window.COURSE.sessions.push(
  /* ------------------------------------------------------------------ */
  {
    id: 'vue-mental-model',
    group: 'vue',
    title: 'Das mentale Modell: Vue vs. React',
    minutes: 10,
    tags: ['reaktivität', 'rendering', 'setup', 'hooks', 'jsx', 'template'],
    tldr: `React führt deine Komponenten­funktion bei <em>jedem</em> Render erneut aus. In Vue läuft <code>&lt;script setup&gt;</code> <strong>genau einmal</strong> pro Komponenten­instanz – danach sorgt ein feingranulares Reaktivitäts­system dafür, dass nur das neu gerendert wird, was sich wirklich geändert hat.`,
    points: [
      `<strong>Setup läuft einmal:</strong> Variablen, Funktionen und Watcher in <code>&lt;script setup&gt;</code> werden nur einmal erzeugt. Nur das (kompilierte) Template wird bei Änderungen neu ausgewertet.`,
      `<strong>Keine Dependency-Arrays:</strong> Vue trackt automatisch, welche reaktiven Werte gelesen werden. <code>useMemo</code>, <code>useCallback</code>, <code>React.memo</code> und „stale closures“ gibt es praktisch nicht.`,
      `<strong>Mutation ist erwünscht:</strong> Statt <code>setCount(c =&gt; c + 1)</code> schreibst du <code>count.value++</code>, statt <code>[...list, item]</code> einfach <code>list.value.push(item)</code>.`,
      `<strong>Templates statt JSX:</strong> HTML-basierte Templates mit Direktiven (<code>v-if</code>, <code>v-for</code>, …). Der Compiler kann dadurch statische Teile hoisten und optimieren. JSX ist in Vue möglich, aber unüblich.`,
      `<strong>Single File Components (SFC):</strong> Eine <code>.vue</code>-Datei bündelt <code>&lt;script&gt;</code>, <code>&lt;template&gt;</code> und <code>&lt;style&gt;</code>.`,
      `<strong>Zwei API-Stile:</strong> <em>Options API</em> (klassisch, <code>data()</code>, <code>methods</code>) und <em>Composition API</em> (<code>ref</code>, <code>computed</code>, …). Als React-Dev lernst du die Composition API mit <code>&lt;script setup&gt;</code> – sie fühlt sich am ehesten wie Hooks an.`
    ],
    compare: [
      {
        title: 'Ein Counter mit abgeleitetem Wert',
        left: { label: 'React', lang: 'jsx', code: `import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)
  // läuft bei JEDEM Render erneut
  const double = count * 2

  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count} (doppelt: {double})
    </button>
  )
}` },
        right: { label: 'Vue', lang: 'vue', playground: true, code: `<script setup>
import { ref, computed } from 'vue'

// läuft genau EINMAL pro Komponenteninstanz
const count = ref(0)
const double = computed(() => count.value * 2)
</script>

<template>
  <button @click="count++">
    {{ count }} (doppelt: {{ double }})
  </button>
</template>` }
      },
      {
        title: 'Kein „stale closure“-Problem',
        left: { label: 'React', lang: 'jsx', code: `const [count, setCount] = useState(0)

useEffect(() => {
  const id = setInterval(() => {
    // "count" direkt zu nutzen würde einfrieren,
    // daher Updater-Funktion
    setCount(c => c + 1)
  }, 1000)
  return () => clearInterval(id)
}, [])` },
        right: { label: 'Vue', lang: 'vue', playground: true, code: `<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const count = ref(0)
let id // normale Variable reicht – setup läuft nur einmal

onMounted(() => {
  id = setInterval(() => count.value++, 1000)
})
onUnmounted(() => clearInterval(id))
</script>

<template>
  <p>Sekunden: {{ count }}</p>
</template>` },
        note: `Weil setup nur einmal läuft, brauchst du für „Instanzvariablen“ kein <code>useRef</code> – eine normale <code>let</code>-Variable genügt.`
      }
    ],
    pitfalls: [
      `<code>.value</code> vergessen: Im <code>&lt;script&gt;</code> brauchst du <code>count.value</code>, im <code>&lt;template&gt;</code> wird automatisch „ausgepackt“ (<code>{{ count }}</code>).`,
      `Reaktive Objekte destrukturieren (<code>const { a } = reactive(obj)</code>) trennt die Reaktivität – mehr dazu in der Reaktivitäts-Session.`,
      `Nicht nach „Wie verhindere ich Re-Renders?“ suchen – Vue rendert bereits nur betroffene Komponenten neu.`
    ],
    quiz: [
      { q: 'Wie oft wird der Code in <code>&lt;script setup&gt;</code> pro Komponenteninstanz ausgeführt?', options: ['Bei jedem Render', 'Genau einmal beim Erzeugen der Instanz', 'Bei jeder Prop-Änderung'], answer: 1, explain: 'Setup läuft einmal. Danach wird nur die Render-Funktion (das kompilierte Template) bei Änderungen erneut ausgeführt.' },
      { q: 'Wie fügst du in Vue einem reaktiven Array <code>items = ref([])</code> ein Element hinzu?', options: ['<code>items.value = [...items.value, x]</code> ist Pflicht', '<code>items.value.push(x)</code> funktioniert reaktiv', '<code>setItems(x)</code>'], answer: 1, explain: 'Vue-Reaktivität basiert auf Proxies – Mutationen wie push() werden erkannt. Immutable Updates funktionieren auch, sind aber nicht nötig.' },
      { q: 'Wozu braucht man in Vue üblicherweise <code>useCallback</code>/<code>useMemo</code>-Äquivalente für stabile Referenzen?', options: ['Ständig, wie in React', 'Praktisch nie – Funktionen werden in setup nur einmal erzeugt', 'Nur in Templates'], answer: 1, explain: 'Funktionen in setup sind automatisch stabil. Für gecachte abgeleitete Werte gibt es computed().' }
    ],
    links: [
      { label: 'Vue Guide: Introduction', url: 'https://vuejs.org/guide/introduction.html', lang: 'EN' },
      { label: 'Composition API FAQ – Vergleich mit React Hooks', url: 'https://vuejs.org/guide/extras/composition-api-faq.html#comparison-with-react-hooks', lang: 'EN' },
      { label: 'Offizielles interaktives Vue-Tutorial', url: 'https://vuejs.org/tutorial/', lang: 'EN' },
      { label: 'vuejs.de: Vue.js Tutorial für Einsteiger', url: 'https://vuejs.de/artikel/vuejs-tutorial-deutsch-anfaenger/', lang: 'DE' }
    ],
    deeper: [
      { label: 'Rendering Mechanism (Virtual DOM + Compiler-Optimierungen)', url: 'https://vuejs.org/guide/extras/rendering-mechanism.html' },
      { label: 'Reactivity in Depth', url: 'https://vuejs.org/guide/extras/reactivity-in-depth.html' },
      { label: 'Options API vs. Composition API', url: 'https://vuejs.org/guide/introduction.html#api-styles' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-sfc',
    group: 'vue',
    title: 'Single File Components & Tooling',
    minutes: 10,
    tags: ['sfc', 'script setup', 'vite', 'scoped css', 'typescript', 'devtools', 'volar'],
    tldr: `Eine <code>.vue</code>-Datei = Logik + Markup + Styles. Mit <code>&lt;script setup&gt;</code> ist alles Top-Level-Deklarierte automatisch im Template verfügbar, importierte Komponenten kannst du direkt verwenden.`,
    points: [
      `<strong>Projekt starten:</strong> <code>npm create vue@latest</code> (Vite-basiert, fragt TS, Router, Pinia, Vitest … ab). Für Nuxt später: <code>npm create nuxt@latest</code>.`,
      `<strong>Aufbau:</strong> <code>&lt;script setup lang="ts"&gt;</code>, <code>&lt;template&gt;</code>, <code>&lt;style scoped&gt;</code>. Reihenfolge ist egal; Konvention: script → template → style.`,
      `<strong>Scoped CSS:</strong> <code>&lt;style scoped&gt;</code> gilt nur für diese Komponente (ähnlich CSS Modules, aber ohne Klassen-Import). Kind-Elemente erreichst du mit <code>:deep(.klasse)</code>. Auch <code>&lt;style module&gt;</code> und <code>v-bind()</code> in CSS sind möglich.`,
      `<strong>Compiler-Makros</strong> ohne Import: <code>defineProps</code>, <code>defineEmits</code>, <code>defineModel</code>, <code>defineExpose</code>, <code>defineSlots</code>, <code>defineOptions</code>.`,
      `<strong>Komponenten verwenden:</strong> Import genügt – keine Registrierung. Im Template <code>&lt;UserCard /&gt;</code> (PascalCase empfohlen).`,
      `<strong>Mehrere Root-Elemente</strong> sind erlaubt (kein Fragment nötig). <code>&lt;template&gt;</code> innerhalb des Templates ist ein unsichtbarer Wrapper wie <code>&lt;&gt;…&lt;/&gt;</code>.`,
      `<strong>Tooling:</strong> VS-Code-Extension <em>„Vue (Official)“</em> (ehemals Volar) für Typen & IntelliSense, <em>Vue DevTools</em> im Browser bzw. als Vite-Plugin.`
    ],
    compare: [
      {
        title: 'Komponente mit lokalem Styling',
        left: { label: 'React + CSS Modules', lang: 'jsx', code: `// Greeting.tsx
import styles from './Greeting.module.css'
import { Avatar } from './Avatar'

type Props = { name: string }

export function Greeting({ name }: Props) {
  return (
    <>
      <Avatar />
      <h1 className={styles.title}>Hallo {name}!</h1>
    </>
  )
}

/* Greeting.module.css */
.title { color: rebeccapurple; }` },
        right: { label: 'Vue SFC', lang: 'vue', code: `<!-- Greeting.vue -->
<script setup lang="ts">
import Avatar from './Avatar.vue'

defineProps<{ name: string }>()
</script>

<template>
  <!-- mehrere Root-Elemente sind ok -->
  <Avatar />
  <h1 class="title">Hallo {{ name }}!</h1>
</template>

<style scoped>
.title { color: rebeccapurple; }
</style>` }
      }
    ],
    pitfalls: [
      `<code>class</code> statt <code>className</code>, <code>for</code> statt <code>htmlFor</code> – es ist echtes HTML.`,
      `Props, die mit <code>defineProps</code> deklariert sind, sind im Template direkt per Name verfügbar (<code>{{ name }}</code>), im Script über das Rückgabeobjekt (<code>props.name</code>) oder per Destructuring.`,
      `Ohne die Extension „Vue (Official)“ fehlen Typprüfung und Autocomplete in Templates – unbedingt installieren.`
    ],
    quiz: [
      { q: 'Was bewirkt <code>&lt;style scoped&gt;</code>?', options: ['Styles werden global, aber erst nach dem Mount geladen', 'Styles gelten nur für Elemente dieser Komponente', 'Styles werden als CSS-in-JS-Objekt exportiert'], answer: 1, explain: 'Vue versieht die Elemente mit einem data-v-Hash-Attribut und schreibt die Selektoren entsprechend um.' },
      { q: 'Muss eine importierte Komponente in <code>&lt;script setup&gt;</code> zusätzlich registriert werden?', options: ['Ja, über <code>components: {}</code>', 'Nein, der Import reicht', 'Nur wenn sie Props hat'], answer: 1, explain: 'In <code>&lt;script setup&gt;</code> sind alle Imports direkt im Template nutzbar.' }
    ],
    links: [
      { label: 'Single-File Components', url: 'https://vuejs.org/guide/scaling-up/sfc.html', lang: 'EN' },
      { label: '<script setup> API', url: 'https://vuejs.org/api/sfc-script-setup.html', lang: 'EN' },
      { label: 'SFC CSS Features (scoped, :deep, v-bind)', url: 'https://vuejs.org/api/sfc-css-features.html', lang: 'EN' },
      { label: 'Tooling (Vite, IDE, DevTools)', url: 'https://vuejs.org/guide/scaling-up/tooling.html', lang: 'EN' },
      { label: 'Vue Playground (im Browser ausprobieren)', url: 'https://play.vuejs.org/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Vue mit TypeScript', url: 'https://vuejs.org/guide/typescript/overview.html' },
      { label: 'Vue DevTools', url: 'https://devtools.vuejs.org/' },
      { label: 'Render-Funktionen & JSX in Vue', url: 'https://vuejs.org/guide/extras/render-function.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-reactivity',
    group: 'vue',
    title: 'Reaktivität: ref, reactive, computed',
    minutes: 15,
    tags: ['ref', 'reactive', 'computed', 'usestate', 'usememo', 'shallowref', 'toref'],
    tldr: `<code>ref()</code> ≈ <code>useState</code>, <code>computed()</code> ≈ <code>useMemo</code> – aber mit automatischem Dependency-Tracking und mutierbarem State. Nimm im Zweifel <strong>immer <code>ref</code></strong>.`,
    points: [
      `<strong><code>ref(wert)</code></strong> funktioniert mit allen Typen. Zugriff im Script über <code>.value</code>, im Template automatisch ausgepackt. Objekte in einem ref sind tief reaktiv.`,
      `<strong><code>reactive(obj)</code></strong> macht ein Objekt direkt reaktiv (Proxy, kein <code>.value</code>) – aber: nur Objekte, nicht neu zuweisbar und Destructuring verliert die Reaktivität. Die offizielle Doku empfiehlt <code>ref</code> als Standard.`,
      `<strong><code>computed(() =&gt; …)</code></strong> ist gecacht und wird nur neu berechnet, wenn sich gelesene Abhängigkeiten ändern. Kein Dependency-Array! Schreibbare computeds gibt es mit <code>{ get, set }</code>.`,
      `<strong>Mutation statt Ersetzen:</strong> <code>user.value.name = 'Ada'</code> oder <code>todos.value.push(t)</code> lösen Updates aus.`,
      `<strong>Performance-Werkzeuge</strong> bei großen Datenmengen: <code>shallowRef</code> (nur <code>.value</code>-Zuweisung ist reaktiv), <code>markRaw</code>, <code>readonly</code>.`,
      `<strong>Helfer:</strong> <code>toRef</code>/<code>toRefs</code> (Eigenschaften als refs herauslösen), <code>toValue</code> (ref, Getter oder Wert → Wert), <code>isRef</code>, <code>unref</code>.`
    ],
    compare: [
      {
        title: 'Gefilterte Todo-Liste',
        left: { label: 'React', lang: 'jsx', code: `const [todos, setTodos] = useState([])
const [showDone, setShowDone] = useState(true)

const visible = useMemo(
  () => todos.filter(t => showDone || !t.done),
  [todos, showDone] // Abhängigkeiten pflegen
)

function toggle(id) {
  setTodos(todos.map(t =>
    t.id === id ? { ...t, done: !t.done } : t
  ))
}` },
        right: { label: 'Vue', lang: 'vue', code: `<script setup>
import { ref, computed } from 'vue'

const todos = ref([])
const showDone = ref(true)

// Abhängigkeiten werden automatisch erkannt
const visible = computed(() =>
  todos.value.filter(t => showDone.value || !t.done)
)

function toggle(todo) {
  todo.done = !todo.done // einfach mutieren
}
</script>` }
      },
      {
        title: 'ref vs. reactive',
        left: { label: 'ref (empfohlen)', lang: 'javascript', code: `const user = ref({ name: 'Ada', age: 36 })

user.value.age++          // reaktiv
user.value = { name: 'Grace', age: 40 } // ok, reaktiv

// Destructuring: Werte sind Kopien (nicht reaktiv),
// aber "user" selbst bleibt reaktiv nutzbar` },
        right: { label: 'reactive', lang: 'javascript', code: `let user = reactive({ name: 'Ada', age: 36 })

user.age++                // reaktiv, kein .value
user = { name: 'Grace' }  // ❌ Reaktivität verloren

const { age } = user      // ❌ age ist nur eine Zahl
const { age: ageRef } = toRefs(user) // ✅ ref` }
      }
    ],
    demo: 'reactivity',
    pitfalls: [
      `<code>console.log(myRef)</code> zeigt ein RefImpl-Objekt – du willst <code>myRef.value</code>.`,
      `Template-Auto-Unwrapping gilt nur für <em>Top-Level</em>-refs. <code>{{ obj.count + 1 }}</code> mit <code>obj = { count: ref(1) }</code> funktioniert nicht wie erwartet.`,
      `Keine Seiteneffekte in <code>computed</code> (kein fetch, keine Mutation) – dafür gibt es <code>watch</code>.`,
      `Ein ref an eine Funktion übergeben: übergib das ref selbst (oder einen Getter), nicht <code>.value</code> – sonst übergibst du nur einen Schnappschuss.`
    ],
    quiz: [
      { q: 'Welche API empfiehlt die Vue-Doku als primäres Werkzeug für reaktiven State?', options: ['<code>reactive()</code>', '<code>ref()</code>', '<code>data()</code>'], answer: 1, explain: 'ref() funktioniert mit allen Typen und kann ohne Reaktivitätsverlust neu zugewiesen und herumgereicht werden.' },
      { q: 'Was ist falsch: <code>const { count } = reactive({ count: 0 })</code>?', options: ['Nichts', '<code>count</code> ist danach eine einfache Zahl ohne Reaktivität', 'reactive akzeptiert keine Zahlen in Objekten'], answer: 1, explain: 'Destructuring liest den Wert einmalig aus. Nutze toRefs() oder bleib bei ref().' },
      { q: 'Wann wird ein <code>computed</code> neu berechnet?', options: ['Bei jedem Render', 'Wenn sich ein darin gelesener reaktiver Wert ändert (lazy beim nächsten Zugriff)', 'Nur wenn man ein Dependency-Array angibt'], answer: 1, explain: 'computed trackt automatisch und cacht das Ergebnis.' }
    ],
    links: [
      { label: 'Reactivity Fundamentals', url: 'https://vuejs.org/guide/essentials/reactivity-fundamentals.html', lang: 'EN' },
      { label: 'Computed Properties', url: 'https://vuejs.org/guide/essentials/computed.html', lang: 'EN' },
      { label: 'API: Reactivity Core', url: 'https://vuejs.org/api/reactivity-core.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'Reactivity in Depth (Proxies, Tracking, Triggering)', url: 'https://vuejs.org/guide/extras/reactivity-in-depth.html' },
      { label: 'API: Reactivity Advanced (shallowRef, markRaw, customRef …)', url: 'https://vuejs.org/api/reactivity-advanced.html' },
      { label: 'API: Reactivity Utilities (toRef, toValue …)', url: 'https://vuejs.org/api/reactivity-utilities.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-template',
    group: 'vue',
    title: 'Template-Syntax & Direktiven',
    minutes: 15,
    tags: ['v-if', 'v-for', 'v-model', 'v-bind', 'v-on', 'v-show', 'jsx', 'class', 'events'],
    tldr: `Alles, was du in JSX mit JavaScript-Ausdrücken löst (<code>&amp;&amp;</code>, <code>map</code>, <code>onChange</code>), erledigst du in Vue mit Direktiven: <code>v-if</code>, <code>v-for</code>, <code>v-model</code>, <code>:attr</code> und <code>@event</code>.`,
    table: {
      head: ['Zweck', 'React / JSX', 'Vue Template'],
      rows: [
        ['Text ausgeben', '<code>{name}</code>', '<code>{{ name }}</code>'],
        ['Attribut binden', '<code>href={url}</code>', '<code>:href="url"</code> (kurz für <code>v-bind:href</code>)'],
        ['Gleichnamig binden', '<code>id={id}</code>', '<code>:id</code> (ab Vue 3.4)'],
        ['Props spreaden', '<code>{...props}</code>', '<code>v-bind="obj"</code>'],
        ['Event', '<code>onClick={fn}</code>', '<code>@click="fn"</code> (kurz für <code>v-on:click</code>)'],
        ['preventDefault', '<code>e.preventDefault()</code>', '<code>@submit.prevent="save"</code>'],
        ['Bedingung', '<code>{ok &amp;&amp; &lt;A/&gt;}</code> / Ternary', '<code>v-if</code> / <code>v-else-if</code> / <code>v-else</code>'],
        ['Nur verstecken', '<code>style={{display: …}}</code>', '<code>v-show="ok"</code>'],
        ['Liste', '<code>{items.map(i =&gt; &lt;li key={i.id}&gt;)}</code>', '<code>&lt;li v-for="i in items" :key="i.id"&gt;</code>'],
        ['Formular-Binding', '<code>value</code> + <code>onChange</code>', '<code>v-model="text"</code>'],
        ['Klassen', '<code>className={clsx(…)}</code>', '<code>:class="{ active: isActive }"</code> / Arrays'],
        ['Raw HTML', '<code>dangerouslySetInnerHTML</code>', '<code>v-html="html"</code>'],
        ['Fragment', '<code>&lt;&gt;…&lt;/&gt;</code>', '<code>&lt;template&gt;…&lt;/template&gt;</code>']
      ]
    },
    points: [
      `In <code>{{ }}</code> und Direktiven stehen <strong>JavaScript-Ausdrücke</strong> – keine Statements. Refs werden dort ohne <code>.value</code> verwendet.`,
      `<strong>Event-Modifier:</strong> <code>.prevent</code>, <code>.stop</code>, <code>.once</code>, <code>.self</code>, Key-Modifier wie <code>@keyup.enter</code>.`,
      `<strong><code>v-model</code>-Modifier:</strong> <code>.trim</code>, <code>.number</code>, <code>.lazy</code> (update bei change statt input).`,
      `<strong><code>v-if</code> vs. <code>v-show</code>:</strong> v-if entfernt/erzeugt DOM (inkl. Komponenten-Lifecycle), v-show schaltet nur <code>display</code> – gut für häufiges Togglen.`,
      `<strong><code>v-for</code></strong> mit Index: <code>(item, index) in items</code>, über Objekte: <code>(value, key) in obj</code>, Ranges: <code>n in 10</code>. <code>:key</code> wie in React immer setzen.`
    ],
    compare: [
      {
        title: 'Formular mit Liste',
        left: { label: 'React', lang: 'jsx', code: `function Todos() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])

  function add(e) {
    e.preventDefault()
    setTodos([...todos, { id: Date.now(), text }])
    setText('')
  }

  return (
    <form onSubmit={add}>
      <input value={text}
             onChange={e => setText(e.target.value)} />
      <button disabled={!text}>Add</button>
      {todos.length === 0 && <p>Noch nichts zu tun</p>}
      <ul>
        {todos.map(t => <li key={t.id}>{t.text}</li>)}
      </ul>
    </form>
  )
}` },
        right: { label: 'Vue', lang: 'vue', playground: true, code: `<script setup>
import { ref } from 'vue'

const text = ref('')
const todos = ref([])

function add() {
  todos.value.push({ id: Date.now(), text: text.value })
  text.value = ''
}
</script>

<template>
  <form @submit.prevent="add">
    <input v-model.trim="text" />
    <button :disabled="!text">Add</button>
    <p v-if="todos.length === 0">Noch nichts zu tun</p>
    <ul>
      <li v-for="t in todos" :key="t.id">{{ t.text }}</li>
    </ul>
  </form>
</template>` }
      }
    ],
    demo: 'template',
    pitfalls: [
      `<code>v-if</code> und <code>v-for</code> nicht auf dasselbe Element setzen – in Vue 3 hat <code>v-if</code> Vorrang und sieht die Schleifenvariable nicht. Filtere lieber per <code>computed</code> oder nutze ein umschließendes <code>&lt;template v-for&gt;</code>.`,
      `<code>@click="doIt()"</code> und <code>@click="doIt"</code> funktionieren beide – Vue erzeugt bei Aufrufsyntax automatisch einen Handler. Das ist <em>nicht</em> wie <code>onClick={doIt()}</code> in React!`,
      `Attributwerte ohne <code>:</code> sind Strings: <code>count="5"</code> übergibt <code>"5"</code>, <code>:count="5"</code> die Zahl 5.`
    ],
    quiz: [
      { q: 'Wie übergibst du die Zahl 42 (nicht den String) als Prop <code>max</code>?', options: ['<code>max="42"</code>', '<code>:max="42"</code>', '<code>max={42}</code>'], answer: 1, explain: 'Mit : (v-bind) wird der Wert als JavaScript-Ausdruck ausgewertet.' },
      { q: 'Was macht <code>@submit.prevent="save"</code>?', options: ['Ruft save auf und verhindert das Standard-Submit', 'Verhindert, dass save aufgerufen wird', 'Speichert das Formular im localStorage'], answer: 0, explain: '.prevent ruft event.preventDefault() auf.' },
      { q: 'Ein Panel wird sehr häufig auf- und zugeklappt. Was ist meist günstiger?', options: ['<code>v-if</code>', '<code>v-show</code>', 'Beide identisch'], answer: 1, explain: 'v-show rendert einmal und toggelt nur CSS display. v-if hat höhere Toggle-Kosten, aber geringere Initialkosten.' }
    ],
    links: [
      { label: 'Template Syntax', url: 'https://vuejs.org/guide/essentials/template-syntax.html', lang: 'EN' },
      { label: 'Conditional Rendering', url: 'https://vuejs.org/guide/essentials/conditional.html', lang: 'EN' },
      { label: 'List Rendering', url: 'https://vuejs.org/guide/essentials/list.html', lang: 'EN' },
      { label: 'Event Handling', url: 'https://vuejs.org/guide/essentials/event-handling.html', lang: 'EN' },
      { label: 'Form Input Bindings (v-model)', url: 'https://vuejs.org/guide/essentials/forms.html', lang: 'EN' },
      { label: 'Class & Style Bindings', url: 'https://vuejs.org/guide/essentials/class-and-style.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'API: Built-in Directives', url: 'https://vuejs.org/api/built-in-directives.html' },
      { label: 'Custom Directives', url: 'https://vuejs.org/guide/reusability/custom-directives.html' },
      { label: 'Transitions (<Transition>, <TransitionGroup>)', url: 'https://vuejs.org/guide/built-ins/transition.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-props-emits',
    group: 'vue',
    title: 'Props, Emits & v-model auf Komponenten',
    minutes: 15,
    tags: ['props', 'emit', 'defineprops', 'defineemits', 'definemodel', 'callback', 'attrs', 'fallthrough'],
    tldr: `Props fließen nach unten (wie in React). Nach oben kommuniziert ein Kind aber nicht über Callback-Props, sondern über <strong>Events</strong>: <code>emit('save', data)</code> → Eltern hören mit <code>@save</code>. Für Zwei-Wege-Binding gibt es <code>defineModel()</code>.`,
    points: [
      `<strong><code>defineProps&lt;{ … }&gt;()</code></strong> mit TypeScript-Typen. Defaults ab Vue 3.5 per Destructuring: <code>const { size = 'md' } = defineProps&lt;…&gt;()</code> – bleibt reaktiv (Compiler-Magie). Alternativ <code>withDefaults</code>.`,
      `<strong>Props sind readonly</strong> – One-Way-Data-Flow wie in React.`,
      `<strong><code>defineEmits</code></strong> deklariert Events. Der Elternteil hört mit <code>@event-name</code>. Callback-Props funktionieren technisch auch, sind aber nicht idiomatisch.`,
      `<strong><code>defineModel()</code></strong> (ab 3.4) erzeugt ein ref, das mit dem <code>v-model</code> der Eltern synchronisiert ist. Mehrere Models: <code>defineModel('title')</code> ↔ <code>v-model:title</code>.`,
      `<strong>Fallthrough-Attribute:</strong> Nicht deklarierte Attribute (<code>class</code>, <code>style</code>, <code>id</code>, Listener) landen automatisch auf dem Root-Element. In React müsstest du <code>...rest</code> manuell spreaden. Abschalten mit <code>defineOptions({ inheritAttrs: false })</code>, Zugriff über <code>$attrs</code>/<code>useAttrs()</code>.`,
      `<strong>Namenskonvention:</strong> Props im Script camelCase (<code>userName</code>), im Template gern kebab-case (<code>user-name="…"</code>) – beides funktioniert.`
    ],
    compare: [
      {
        title: 'Kind meldet etwas an Eltern',
        left: { label: 'React', lang: 'jsx', code: `function Rating({ value, onChange }) {
  return [1, 2, 3, 4, 5].map(n => (
    <button key={n} onClick={() => onChange(n)}>
      {n <= value ? '★' : '☆'}
    </button>
  ))
}

// Eltern
<Rating value={stars} onChange={setStars} />` },
        right: { label: 'Vue', lang: 'vue', code: `<!-- Rating.vue -->
<script setup lang="ts">
const props = defineProps<{ value: number }>()
const emit = defineEmits<{ change: [value: number] }>()
</script>

<template>
  <button v-for="n in 5" :key="n" @click="emit('change', n)">
    {{ n <= props.value ? '★' : '☆' }}
  </button>
</template>

<!-- Eltern -->
<Rating :value="stars" @change="stars = $event" />` }
      },
      {
        title: 'Dasselbe mit defineModel (Zwei-Wege-Binding)',
        left: { label: 'React (controlled)', lang: 'jsx', code: `function Rating({ value, onChange }) { /* ... */ }

<Rating value={stars} onChange={setStars} />` },
        right: { label: 'Vue', lang: 'vue', playground: true, code: `<!-- Rating.vue -->
<script setup>
const model = defineModel({ type: Number, default: 0 })
</script>

<template>
  <button v-for="n in 5" :key="n" @click="model = n">
    {{ n <= model ? '★' : '☆' }}
  </button>
</template>

<!-- Eltern: <Rating v-model="stars" /> -->` },
        note: `<code>v-model="stars"</code> ist Zucker für <code>:modelValue="stars" @update:modelValue="v =&gt; stars = v"</code>.`
      }
    ],
    pitfalls: [
      `Nie eine Prop direkt mutieren (<code>props.value = 3</code>) – Vue warnt. Emit oder <code>defineModel</code> verwenden.`,
      `Bei destrukturierten Props in einem <code>watch</code> einen Getter übergeben: <code>watch(() =&gt; foo, …)</code>, nicht <code>watch(foo, …)</code>.`,
      `<code>$event</code> im Template enthält beim Komponenten-Event den ersten emit-Parameter, beim DOM-Event das native Event.`
    ],
    quiz: [
      { q: 'Wie meldet eine Kindkomponente idiomatisch eine Änderung nach oben?', options: ['Callback-Prop <code>onChange</code>', '<code>emit(\'change\', wert)</code> + <code>@change</code> beim Elternteil', 'Direkte Mutation der Prop'], answer: 1, explain: 'Events via defineEmits sind der Vue-Weg; Props bleiben readonly.' },
      { q: 'Wozu ist <code>v-model="x"</code> auf einer Komponente Kurzschreibweise?', options: ['<code>:value="x" @input="…"</code>', '<code>:modelValue="x" @update:modelValue="…"</code>', '<code>:model="x"</code>'], answer: 1, explain: 'Die Komponente bekommt modelValue und emittiert update:modelValue – defineModel() kapselt beides.' },
      { q: 'Du übergibst <code>class="mt-4"</code> an <code>&lt;MyButton&gt;</code>, das class nicht als Prop deklariert. Was passiert?', options: ['Wird ignoriert', 'Landet automatisch auf dem Root-Element von MyButton', 'Fehler'], answer: 1, explain: 'Fallthrough-Attribute werden auf das Root-Element übertragen (und mit vorhandenen Klassen gemerged).' }
    ],
    links: [
      { label: 'Props', url: 'https://vuejs.org/guide/components/props.html', lang: 'EN' },
      { label: 'Component Events (emit)', url: 'https://vuejs.org/guide/components/events.html', lang: 'EN' },
      { label: 'Component v-model / defineModel', url: 'https://vuejs.org/guide/components/v-model.html', lang: 'EN' },
      { label: 'Fallthrough Attributes', url: 'https://vuejs.org/guide/components/attrs.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'TypeScript mit der Composition API (Props/Emits typisieren)', url: 'https://vuejs.org/guide/typescript/composition-api.html' },
      { label: 'Async Components (≈ React.lazy)', url: 'https://vuejs.org/guide/components/async.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-slots',
    group: 'vue',
    title: 'Slots statt children & Render-Props',
    minutes: 10,
    tags: ['slots', 'children', 'render props', 'scoped slots', 'named slots'],
    tldr: `<code>&lt;slot /&gt;</code> ≈ <code>children</code>. Benannte Slots ersetzen mehrere ReactNode-Props, <em>Scoped Slots</em> ersetzen Render-Props.`,
    points: [
      `<strong>Default-Slot:</strong> Inhalt zwischen den Tags landet in <code>&lt;slot /&gt;</code>. Inhalt innerhalb von <code>&lt;slot&gt;…&lt;/slot&gt;</code> ist Fallback.`,
      `<strong>Benannte Slots:</strong> <code>&lt;slot name="header" /&gt;</code> im Kind, <code>&lt;template #header&gt;…&lt;/template&gt;</code> im Elternteil.`,
      `<strong>Scoped Slots:</strong> Das Kind reicht Daten nach oben: <code>&lt;slot :item="item" /&gt;</code>, der Elternteil empfängt sie: <code>&lt;template #default="{ item }"&gt;</code>.`,
      `<strong>Prüfen, ob ein Slot befüllt ist:</strong> <code>$slots.header</code> bzw. <code>useSlots()</code>. Typisieren mit <code>defineSlots</code>.`
    ],
    compare: [
      {
        title: 'Card mit Header und Body',
        left: { label: 'React', lang: 'jsx', code: `function Card({ header, children }) {
  return (
    <section className="card">
      <header>{header ?? 'Ohne Titel'}</header>
      {children}
    </section>
  )
}

<Card header={<h2>Profil</h2>}>
  <p>Inhalt</p>
</Card>` },
        right: { label: 'Vue', lang: 'vue', code: `<!-- Card.vue -->
<template>
  <section class="card">
    <header><slot name="header">Ohne Titel</slot></header>
    <slot />
  </section>
</template>

<!-- Verwendung -->
<Card>
  <template #header><h2>Profil</h2></template>
  <p>Inhalt</p>
</Card>` }
      },
      {
        title: 'Render-Prop → Scoped Slot',
        left: { label: 'React', lang: 'jsx', code: `function List({ items, renderItem }) {
  return <ul>{items.map(i =>
    <li key={i.id}>{renderItem(i)}</li>)}</ul>
}

<List items={users}
      renderItem={u => <b>{u.name}</b>} />` },
        right: { label: 'Vue', lang: 'vue', code: `<!-- List.vue -->
<script setup>
defineProps(['items'])
</script>
<template>
  <ul>
    <li v-for="i in items" :key="i.id">
      <slot :item="i" />
    </li>
  </ul>
</template>

<!-- Verwendung -->
<List :items="users" v-slot="{ item }">
  <b>{{ item.name }}</b>
</List>` }
      }
    ],
    pitfalls: [
      `<code>#header</code> ist Kurzform für <code>v-slot:header</code> und funktioniert nur auf <code>&lt;template&gt;</code> oder direkt auf der Komponente (beim Default-Slot).`,
      `Slot-Inhalte werden im Scope der <em>Eltern</em> kompiliert – sie sehen die Daten des Kindes nur über Slot-Props.`
    ],
    quiz: [
      { q: 'Was entspricht React <code>children</code>?', options: ['<code>$attrs</code>', 'Der Default-Slot <code>&lt;slot /&gt;</code>', '<code>provide/inject</code>'], answer: 1, explain: 'Alles zwischen den Komponententags landet im Default-Slot.' },
      { q: 'Mit welchem Konzept ersetzt du Render-Props?', options: ['Scoped Slots', 'Teleport', 'Mixins'], answer: 0, explain: 'Das Kind übergibt Daten an den Slot (<slot :item="i" />), der Elternteil rendert damit.' }
    ],
    links: [
      { label: 'Slots', url: 'https://vuejs.org/guide/components/slots.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'Teleport (≈ createPortal)', url: 'https://vuejs.org/guide/built-ins/teleport.html' },
      { label: 'KeepAlive (Komponenten-State cachen)', url: 'https://vuejs.org/guide/built-ins/keep-alive.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-watch-lifecycle',
    group: 'vue',
    title: 'Watchers, Lifecycle & Template-Refs',
    minutes: 15,
    tags: ['watch', 'watcheffect', 'useeffect', 'onmounted', 'lifecycle', 'useref', 'template ref', 'nexttick'],
    tldr: `<code>useEffect</code> wird in Vue aufgeteilt: <strong>Lifecycle-Hooks</strong> (<code>onMounted</code>, <code>onUnmounted</code>) für Mount/Unmount und <strong><code>watch</code>/<code>watchEffect</code></strong> für Reaktionen auf Datenänderungen.`,
    points: [
      `<strong><code>watch(quelle, (neu, alt) =&gt; …, optionen)</code></strong>: Quelle ist ein ref, ein Getter <code>() =&gt; props.id</code> oder ein Array davon. Optionen: <code>immediate</code>, <code>deep</code>, <code>once</code>.`,
      `<strong><code>watchEffect(fn)</code></strong> läuft sofort und trackt automatisch alles, was gelesen wird – wie ein useEffect mit perfekt gepflegtem Dependency-Array.`,
      `<strong>Cleanup:</strong> <code>onWatcherCleanup(() =&gt; …)</code> (ab 3.5) oder dritter Callback-Parameter <code>onCleanup</code>. Watcher in setup werden beim Unmount automatisch gestoppt.`,
      `<strong>Lifecycle:</strong> <code>onMounted</code>, <code>onUpdated</code>, <code>onBeforeUnmount</code>, <code>onUnmounted</code> – einfach in setup aufrufen.`,
      `<strong>DOM-Zugriff:</strong> <code>const input = useTemplateRef('input')</code> (ab 3.5) + <code>&lt;input ref="input"&gt;</code>. Ältere Variante: <code>const input = ref(null)</code> mit gleichem Namen.`,
      `<strong><code>useRef</code> für Instanzwerte</strong> brauchst du nicht – normale Variablen in setup überleben Re-Renders.`,
      `<strong><code>await nextTick()</code></strong> wartet, bis das DOM nach einer State-Änderung aktualisiert ist.`,
      `<strong>Wie in React:</strong> Abgeleiteter State gehört in <code>computed</code>, nicht in einen Watcher („You might not need an effect“ gilt auch hier).`
    ],
    compare: [
      {
        title: 'Daten laden, wenn sich eine ID ändert',
        left: { label: 'React', lang: 'jsx', code: `function User({ id }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/users/' + id)
      .then(r => r.json())
      .then(u => { if (!cancelled) setUser(u) })
    return () => { cancelled = true }
  }, [id])

  return <p>{user?.name}</p>
}` },
        right: { label: 'Vue', lang: 'vue', code: `<script setup>
import { ref, watch, onWatcherCleanup } from 'vue'

const props = defineProps(['id'])
const user = ref(null)

watch(() => props.id, async (id) => {
  const controller = new AbortController()
  onWatcherCleanup(() => controller.abort())
  const r = await fetch('/api/users/' + id, { signal: controller.signal })
  user.value = await r.json()
}, { immediate: true })
</script>

<template><p>{{ user?.name }}</p></template>` },
        note: `<code>onWatcherCleanup</code> muss vor dem ersten <code>await</code> aufgerufen werden. In Nuxt würdest du hier einfach <code>useFetch</code> nehmen (Teil 2).`
      },
      {
        title: 'Fokus beim Mount (DOM-Ref)',
        left: { label: 'React', lang: 'jsx', code: `function Search() {
  const inputRef = useRef(null)
  useEffect(() => {
    inputRef.current.focus()
  }, [])
  return <input ref={inputRef} />
}` },
        right: { label: 'Vue', lang: 'vue', playground: true, code: `<script setup>
import { onMounted, useTemplateRef } from 'vue'

const input = useTemplateRef('search')
onMounted(() => input.value.focus())
</script>

<template>
  <input ref="search" placeholder="Ich habe Fokus" />
</template>` }
      }
    ],
    demo: 'watch',
    pitfalls: [
      `<code>watch(props.id, …)</code> funktioniert nicht – das ist nur ein Wert. Nutze einen Getter: <code>watch(() =&gt; props.id, …)</code>.`,
      `<code>watch</code> ist standardmäßig <em>lazy</em> (läuft nicht initial) – für useEffect-ähnliches Verhalten <code>{ immediate: true }</code> setzen oder <code>watchEffect</code> nutzen.`,
      `Watcher, die asynchron (z.&nbsp;B. in einem <code>setTimeout</code>) erzeugt werden, werden nicht automatisch gestoppt.`
    ],
    quiz: [
      { q: 'Welches Vue-Konstrukt passt zu <code>useEffect(() =&gt; {…}, [])</code> (nur beim Mount)?', options: ['<code>watchEffect</code>', '<code>onMounted</code>', '<code>computed</code>'], answer: 1, explain: 'Mount-Logik gehört in onMounted, Cleanup in onUnmounted.' },
      { q: 'Läuft <code>watch(source, cb)</code> standardmäßig direkt beim Erstellen?', options: ['Ja', 'Nein, erst bei der ersten Änderung – außer mit <code>immediate: true</code>', 'Nur im Browser'], answer: 1, explain: 'watch ist lazy. watchEffect hingegen läuft sofort.' },
      { q: 'Wie speicherst du eine Timer-ID, die nicht reaktiv sein muss?', options: ['<code>useRef()</code>', 'Eine normale <code>let</code>-Variable in setup', '<code>reactive({ id })</code>'], answer: 1, explain: 'setup läuft nur einmal – normale Variablen bleiben erhalten.' }
    ],
    links: [
      { label: 'Watchers', url: 'https://vuejs.org/guide/essentials/watchers.html', lang: 'EN' },
      { label: 'Lifecycle Hooks', url: 'https://vuejs.org/guide/essentials/lifecycle.html', lang: 'EN' },
      { label: 'Template Refs', url: 'https://vuejs.org/guide/essentials/template-refs.html', lang: 'EN' }
    ],
    deeper: [
      { label: 'API: Composition API Lifecycle Hooks', url: 'https://vuejs.org/api/composition-api-lifecycle.html' },
      { label: 'Watcher Flush Timing (pre/post/sync)', url: 'https://vuejs.org/guide/essentials/watchers.html#callback-flush-timing' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-composables',
    group: 'vue',
    title: 'Composables statt Custom Hooks',
    minutes: 10,
    tags: ['composables', 'custom hooks', 'vueuse', 'tovalue', 'reuse'],
    tldr: `Composables sind Funktionen <code>useXyz()</code>, die Composition-API-Logik kapseln – wie Custom Hooks, aber <strong>ohne Rules of Hooks</strong> und ohne Re-Run bei jedem Render.`,
    points: [
      `Ein Composable gibt meist ein Objekt mit <strong>refs</strong> zurück, damit Destructuring reaktiv bleibt: <code>const { x, y } = useMouse()</code>.`,
      `Eingaben flexibel annehmen: Typ <code>MaybeRefOrGetter&lt;T&gt;</code> und intern <code>toValue(input)</code> in einem <code>watchEffect</code>/<code>computed</code> lesen.`,
      `Aufruf <strong>synchron in setup</strong> (damit Lifecycle-Hooks der Komponente zugeordnet werden). Bedingte Aufrufe oder Schleifen sind aber erlaubt – es gibt keine Hook-Reihenfolge.`,
      `<strong>VueUse</strong> ist die Standard-Bibliothek mit 200+ Composables (<code>useLocalStorage</code>, <code>useDebounceFn</code>, <code>useIntersectionObserver</code> …) – vergleichbar mit usehooks-ts/react-use.`
    ],
    compare: [
      {
        title: 'Mausposition',
        left: { label: 'React Hook', lang: 'jsx', code: `export function useMouse() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const update = e => setPos({ x: e.pageX, y: e.pageY })
    window.addEventListener('mousemove', update)
    return () => window.removeEventListener('mousemove', update)
  }, [])

  return pos
}` },
        right: { label: 'Vue Composable', lang: 'javascript', code: `// composables/useMouse.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)
  const update = e => { x.value = e.pageX; y.value = e.pageY }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}

// Verwendung in einer Komponente:
// const { x, y } = useMouse()` }
      },
      {
        title: 'Composable mit reaktiver Eingabe',
        left: { label: 'React', lang: 'jsx', code: `function useTitle(title) {
  useEffect(() => {
    document.title = title
  }, [title])
}

useTitle(\`\${count} neue Nachrichten\`)` },
        right: { label: 'Vue', lang: 'javascript', code: `import { watchEffect, toValue } from 'vue'

export function useTitle(title) {
  // title darf Wert, ref oder Getter sein
  watchEffect(() => {
    document.title = toValue(title)
  })
}

useTitle(() => \`\${count.value} neue Nachrichten\`)` }
      }
    ],
    pitfalls: [
      `Ein Composable, das ein <code>reactive()</code>-Objekt zurückgibt, verliert beim Destructuring die Reaktivität – refs zurückgeben.`,
      `Gemeinsamer State <em>außerhalb</em> der Funktion (Modul-Scope) ist ein globaler Singleton. In SSR (Nuxt) ist das gefährlich (State-Leak zwischen Requests) – dort <code>useState</code> oder Pinia nutzen.`
    ],
    quiz: [
      { q: 'Gelten die „Rules of Hooks“ (gleiche Aufrufreihenfolge) für Composables?', options: ['Ja, genauso', 'Nein – aber Composables sollten synchron in setup aufgerufen werden', 'Nur in Nuxt'], answer: 1, explain: 'Da setup nur einmal läuft, gibt es keine Reihenfolge-Abhängigkeit. Synchroner Aufruf ist nötig, damit Lifecycle-Hooks registriert werden können.' },
      { q: 'Welche Hilfsfunktion löst Wert, ref oder Getter einheitlich auf?', options: ['<code>unref</code>', '<code>toValue</code>', '<code>toRaw</code>'], answer: 1, explain: 'toValue() (ab 3.3) ruft Getter auf und packt refs aus. unref() kann keine Getter.' }
    ],
    links: [
      { label: 'Composables', url: 'https://vuejs.org/guide/reusability/composables.html', lang: 'EN' },
      { label: 'VueUse', url: 'https://vueuse.org/', lang: 'EN' }
    ],
    deeper: [
      { label: 'Composables vs. React Hooks (Doku-Abschnitt)', url: 'https://vuejs.org/guide/reusability/composables.html#comparisons-with-other-techniques' },
      { label: 'Plugins (App-weite Funktionalität)', url: 'https://vuejs.org/guide/reusability/plugins.html' }
    ]
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'vue-state',
    group: 'vue',
    title: 'Provide/Inject & Pinia (State Management)',
    minutes: 15,
    tags: ['provide', 'inject', 'context', 'pinia', 'zustand', 'redux', 'store', 'storetorefs'],
    tldr: `<code>provide</code>/<code>inject</code> ≈ React Context (ohne Provider-Komponente). Für App-weiten State ist <strong>Pinia</strong> der offizielle Standard – ergonomisch wie Zustand, mit DevTools-Support wie Redux.`,
    points: [
      `<strong><code>provide(key, value)</code></strong> in einem Vorfahren, <strong><code>inject(key, default)</code></strong> in einem beliebigen Nachfahren. Reaktiv bleibt es, wenn du ein ref/reactive bereitstellst.`,
      `Für TypeScript: <code>const key = Symbol() as InjectionKey&lt;Ref&lt;User&gt;&gt;</code>.`,
      `Kein Re-Render-Problem wie bei Context: Nur Komponenten, die den konkreten Wert lesen, aktualisieren sich.`,
      `<strong>Pinia</strong>: <code>defineStore('id', () =&gt; { … })</code> im „Setup-Store“-Stil = refs sind State, computeds sind Getter, Funktionen sind Actions.`,
      `Store in Komponenten: <code>const cart = useCartStore()</code>. Destructuring nur mit <code>storeToRefs(cart)</code> (für State/Getter), Actions direkt.`,
      `In Nuxt: Modul <code>@pinia/nuxt</code> – SSR-sicher inklusive State-Übertragung an den Client.`
    ],
    compare: [
      {
        title: 'Theme-Context',
        left: { label: 'React', lang: 'jsx', code: `const ThemeContext = createContext('light')

function App() {
  const [theme, setTheme] = useState('dark')
  return (
    <ThemeContext.Provider value={theme}>
      <Toolbar />
    </ThemeContext.Provider>
  )
}

function Button() {
  const theme = useContext(ThemeContext)
  return <button className={theme}>OK</button>
}` },
        right: { label: 'Vue', lang: 'vue', code: `<!-- App.vue -->
<script setup>
import { ref, provide } from 'vue'
const theme = ref('dark')
provide('theme', theme) // ref → bleibt reaktiv
</script>
<template><Toolbar /></template>

<!-- Button.vue (beliebig tief) -->
<script setup>
import { inject } from 'vue'
const theme = inject('theme', 'light')
</script>
<template><button :class="theme">OK</button></template>` }
      },
      {
        title: 'Globaler Store',
        left: { label: 'Zustand', lang: 'javascript', code: `import { create } from 'zustand'

export const useCart = create((set, get) => ({
  items: [],
  add: (item) => set({ items: [...get().items, item] }),
  total: () => get().items.reduce((s, i) => s + i.price, 0),
}))

// Komponente
const items = useCart(s => s.items)
const add = useCart(s => s.add)` },
        right: { label: 'Pinia', lang: 'javascript', code: `import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const total = computed(() =>
    items.value.reduce((s, i) => s + i.price, 0))
  function add(item) { items.value.push(item) }
  return { items, total, add }
})

// Komponente
const cart = useCartStore()
const { items, total } = storeToRefs(cart)
cart.add(product)` }
      }
    ],
    pitfalls: [
      `<code>const { items } = useCartStore()</code> ohne <code>storeToRefs</code> → nicht mehr reaktiv.`,
      `Ein simples <code>export const state = ref()</code> im Modul-Scope funktioniert in einer SPA als globaler Store, in SSR (Nuxt) teilen sich aber alle Requests diesen State!`
    ],
    quiz: [
      { q: 'Was braucht Vues provide/inject im Gegensatz zu React Context nicht?', options: ['Einen Key', 'Eine Provider-Komponente im Template', 'Einen Default-Wert'], answer: 1, explain: 'provide() wird einfach in setup des Vorfahren aufgerufen.' },
      { q: 'Wie destrukturierst du State aus einem Pinia-Store reaktiv?', options: ['<code>const { a } = store</code>', '<code>const { a } = storeToRefs(store)</code>', '<code>const { a } = toRaw(store)</code>'], answer: 1, explain: 'storeToRefs erzeugt refs für State und Getter.' }
    ],
    links: [
      { label: 'Provide / Inject', url: 'https://vuejs.org/guide/components/provide-inject.html', lang: 'EN' },
      { label: 'State Management (Vue Guide)', url: 'https://vuejs.org/guide/scaling-up/state-management.html', lang: 'EN' },
      { label: 'Pinia: Introduction', url: 'https://pinia.vuejs.org/introduction.html', lang: 'EN' },
      { label: 'Pinia: Setup Stores', url: 'https://pinia.vuejs.org/core-concepts/#Setup-Stores', lang: 'EN' }
    ],
    deeper: [
      { label: 'Pinia mit Nuxt', url: 'https://pinia.vuejs.org/ssr/nuxt.html' },
      { label: 'Vue Router (falls du Vue ohne Nuxt nutzt)', url: 'https://router.vuejs.org/' }
    ]
  }
);
