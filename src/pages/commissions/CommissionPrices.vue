<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCommissions } from '@/composables/useCommissions'

const { commissionsTypes } = useCommissions()

const selectedCommission=ref('portrait')
const selectedSize = ref('small')

const sizePrices = {
small: 1,
medium: 1.5,
large: 2,
}

const selectedType = computed(() => commissionsTypes.find(
item => item.id === selectedCommission.value
)
)

const estimatedPrice = computed(() => {
if (!selectedType.value) return 0

return selectedType.value.price *
sizePrices[selectedSize.value as keyof typeof sizePrices]
})
</script>

<template>
    <section class="mx-auto max--w-3xl space-y-8">
        <header class="text-center">
            <h2 class="mb-4 text-3xl font-bold">
                Commission Prices
            </h2>
            <p class="text-white/70">
                Escoge tu tipo de comisión y calcula el precio estimado.
            </p>
        </header>
        <div class="grid frid-cols-1 gap-6 sm:grid-cols-2">
            <div class="space-y-2">
                <label for="commission" class="block font-medium">
                    Tipo de Obra
                </label>
                <select
                id="commission"
                v-model="selectedCommission"
                class="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-white">
                <option
                v-for="item in commissionsTypes"
                :key="item.id"
                :value="item.id"
                class="bg-black"
                >
                {{ item.name }}
                </option>
            </select>
            </div>
            <div class="space-y-2">
                <label for="size" class="block font-medium">
                    Size
                </label>
                <select
                id="size"
                v-model="selectedSize"
                class="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-white">
                <option value="small" class="bg-black">
                    Small
                </option>
                <option value="medium" class="bg-black">
                    Medium
                </option>
                <option value="large" class="bg-black">
                    Large
                </option>
            </select>
            </div>
        </div>
        <div class="rounded-2xl bg-black/30 p-8 text-center">
            <p class="mb-2 text-white/60">
            Precio Estimado
            </p>

            <p class="text-5xl font-bold">
            €{{ estimatedPrice }}
            </p>

            <p class="mt-4 text-sm text-white/60">
            Los precios finales pueden variar según la complejidad
            de la obra de arte.
            </p>
        </div>
    </section>
</template>



<style scoped>

</style>