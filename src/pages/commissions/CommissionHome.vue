<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ArrowRight, Router } from '@lucide/vue'
import { useCommissions } from '@/composables/useCommissions'

const { commissionsTypes } = useCommissions()

</script>

<template>
    <div class="space-y-12">
        <section class="py-8 text-center sm:py-16">
            <p class="mb-3 text-sm uppercase tracking-[0.3em] text-white/60">
                Custom artwork
            </p>
            <h2 class="mb-6 text-4xl font-bold sm:text-6xl">
                Create something personal
            </h2>

            <p class="mx-auto max-w-2xl leading-relaxed text-white/70">
                Produzco obras de arte personalizadas, adaptadas a tus preferencias y estilo. Ya sea un retrato, una ilustración o un diseño único, puedo ayudarte a dar vida a tu visión artística.
            </p>
            <RouterLink to="/commissions/request" class="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-medium text-black transition hover:bg-white/80">
                Request a commission
                <ArrowRight class="size-4" />
            </RouterLink>
        </section>

        <section>
            <h3 class="mb-6 text-2xl font-semibold">
                Comissiones Disponibles
            </h3>
            <div class="grid grid-cols-1 gap-6 sm: grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="commission in commissionsTypes"
                    :key="commission.id"
                    class="overflow-hidden rounded-x1 border border-white/20 bg-black/20"
                    >
                <img
                :src="commission.image"
                :alt="commission.name"
                class="h-64 w-full object-cover"
                />
                 <div class="space-y-3 p-5">
                <h4 class="text-xl font-semibold">
                    {{ commission.name }}
                </h4>
                <p class="text-white/70">
                    {{ commission.description }}
                </p>
                </div>
                </article>
            </div>

        </section>
        <section class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <RouterLink to="/commissions/prices"
            class="rounded-x1 border border-white/20 p-6 transition hover:bg-white/10">
            <h3 class="mb-2 text-xl font-semibold">
                Precios
            </h3>
            <p class="text-white/70">
                Descubre los precios de mis comisiones y encuentra la opción que se ajuste a tu presupuesto.
            </p>
            </RouterLink>
            <RouterLink to="/commissions/process"
            class="roudned-xl border border-white/20 p-6 transition hover:bg-white/10">
            <h3 class="mb-2 text-xl font-semibold">
                Proceso
            </h3>
            <p class="text-white/70">
                Descubre cómo funciona el proceso de comisión y qué esperar en cada etapa.
            </p>
            </RouterLink>
        </section>
    </div>
</template>


<style scoped>

</style>