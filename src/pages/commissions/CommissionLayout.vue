<script setup lang="ts">
import {House} from '@lucide/vue'
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
    router.push('/')
}
</script>

<template>
    <main class="min-h-screen px-4 py-6 text-white sm:px-8 lg:px-16">
        <header class="mx-auto max-w-6xl">
             <div class="mb-6 flex items-center justify-between gap-4">
                 <Button
                variant="ghost"
                size="icon"
                aria-label="Go to home"
                @click="$router.push('/')"
                >
                <House class="size-5"/>
                 </Button>
                <h1 class="text-xl font-semibold sm:text-2xl">
                Commissions
                </h1>
             </div>
            <nav class="mb-10 flex flex-wrap justify-center gap-2 border-b border-white/20 pb-4">
            <RouterLink
            to="/commissions"
            class="rounded-lg px-4 py-2 text-sm transition hover:bg-white/10"
            active-class="bg-white/20"
            exact-active-class="bg-white/20"
            >
            Overview
            </RouterLink>
            <RouterLink
                to="/commissions/prices"
                class="rounded-lg px-4 py-2 text-sm transition hover:bg-white/10"
                active-class="bg-white/20"
                >
                Prices
            </RouterLink>

            <RouterLink
                to="/commissions/process"
                class="rounded-lg px-4 py-2 text-sm transition hover:bg-white/10"
                active-class="bg-white/20"
                >
                Process
            </RouterLink>

            <RouterLink
                to="/commissions/request"
                class="rounded-lg px-4 py-2 text-sm transition hover:bg-white/10"
                active-class="bg-white/20"
                >
                Request
            </RouterLink>
        </nav>
        </header>
        <section class="mx-auto max-w-6xl">
        <RouterView />
        </section>
    </main>
</template>



<style scoped>

</style>