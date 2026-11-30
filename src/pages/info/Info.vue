<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { House, Palette, Pencil, Heart } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useArtSkills } from '@/composables/useArtSkills'

const router= useRouter()

function goHome() {
    router.push('/')
}

const { artSkills } = useArtSkills()

const showProcess = ref(false)

const processButtonText = computed(() => showProcess.value ? 'Hide my process' : 'Discover my process')

</script>

<template>
  <main class="min-h-screen px-5 py-8 text-white sm:px-10 lg:px-20">

     <Button
        variant="ghost"
        size="icon"
        aria-label="Back to home"
        class="mb-6 text-white hover:bg-white/10"
        @click="goHome"
        >
        <House class="size-6" />
     </Button>

        
     <header class="mx-auto mb-12 max-w-4xl text-center">
        <p class="mb-3 text-sm uppercase tracking-[0.3em] text-white/60">
        Get to know me
        </p>

        <h1 class="text-4xl font-bold sm:text-6xl">
        About Me
        </h1>
     </header>

        
     <section
        class="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2"
        >
        <div class="overflow-hidden rounded-2xl">
        <img
        src="/images/yo.JPG"
        alt="Artwork representing my artistic inspiration"
        class="h-80 w-full object-cover sm:h-[450px]"
        />
        </div>

        <div class="space-y-5">
        <h2 class="text-3xl font-semibold">
        Hola, soy Helen
        </h2>

        <p class="leading-relaxed text-white/80">
        Soy una estudiante de artes de origen ecuatoriano, que se mudó a España por seguir mi pasión.
        </p>

        <p class="leading-relaxed text-white/80">
        A lo largo de mis estudios he llegado a navegar a través de varias técnicas tanto húmedas como secas.
        </p>

        <p class="leading-relaxed text-white/80">
        Este portafolio es un espacio donde comparto mi obras, proceso creativo y comisiones.
        </p>
        </div>
     </section>

    
     <section class="mx-auto mt-20 max-w-5xl">
        <h2 class="mb-8 text-center text-3xl font-semibold">
        My Artistic Skills
        </h2>

        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
        v-for="skill in artSkills"
        :key="skill.name"
        class="rounded-xl border border-white/20 bg-black/20 p-6 transition hover:bg-black/40"
        >
        <component
        :is="skill.icon"
        class="mb-4 size-8"
        />

        <h3 class="mb-2 text-xl font-medium">
        {{ skill.name }}
        </h3>

        <p class="text-sm leading-relaxed text-white/70">
        {{ skill.description }}
        </p>
        </article>
        </div>
     </section>

   
     <section class="mx-auto mt-20 max-w-3xl text-center">
        <Heart class="mx-auto mb-4 size-8" />

        <h2 class="mb-5 text-3xl font-semibold">
        My Creative Process
        </h2>

        <p class="mb-6 leading-relaxed text-white/80">
        Todas las obras empiezan desde una idea, una emoción o una historia que quiera expresar.
        </p>

        <Button
        variant="outline"
        class="border-white/40 bg-transparent text-white hover:bg-white/10"
        :aria-expanded="showProcess"
        @click="showProcess = !showProcess"
        >
        {{ processButtonText }}
        </Button>

        <div
        v-if="showProcess"
        class="mt-8 rounded-xl bg-black/20 p-6 text-left"
        >
        <ol class="space-y-4">
        <li>
        <strong>01 — Inspiration</strong>
        <p class="text-white/70">
        Busco la idea incial y me planteo como la quiero expresar
        </p>
        </li>

        <li>
        <strong>02 — Exterior Help</strong>
        <p class="text-white/70">
        Busco las referencias necesarias tanto del personaje o paisaje que quiero hacer
        </p>
        </li>

        <li>
        <strong>03 — Sketching</strong>
        <p class="text-white/70">
        Selecciono la mejor técnica para el trabajo y empiezo a hacer bocetos
        </p>
        </li>

        <li>
        <strong>04 — Final details</strong>
        <p class="text-white/70">
        Preparo detalles y limpio la presentación final
        </p>
        </li>
        </ol>
        </div>
        </section>

        
        <footer class="mt-20 pb-10 text-center">
        <h2 class="mb-4 text-2xl font-semibold">
        Want to see my work?
        </h2>

            <Button
            class="text-white"
            @click="router.push('/paintings')"
            >
            Explora mis trabajos antiguos
            </Button>
        </footer>
    </main>

</template>
