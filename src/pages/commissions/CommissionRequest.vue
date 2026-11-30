<script setup lang="ts">
import { ref } from 'vue'
import { useCommissions } from '@/composables/useCommissions'

const { commissionsTypes } = useCommissions()

const name = ref('')
const email = ref('')
const commissionType = ref('portrait')
const size = ref('small')
const deadline = ref('')
const idea = ref('')
const submitted = ref(false)

function submitRequest() {
    submitted.value = true
}
</script>

<template>
    <section class="mx-auto max-w-2xl space-y-8">
        <header class="text-center">
            <h2 class="mb-4 text-3xl font-bold">
                Solicitud de comisión
            </h2>
            <p class="text-white/70">
                Completa el cuestionario para solicitar tu obra personalizada.
            </p>
        </header>

        <form
            class="space-y-5 rounded-lg border border-white/20 bg-black/20 p-6 sm:p-8"
            @submit.prevent="submitRequest"
        >
            <div class="grid gap-5 sm:grid-cols-2">
                <div class="space-y-2">
                    <label for="name" class="block font-medium">
                        Nombre
                    </label>
                    <input
                        id="name"
                        v-model="name"
                        type="text"
                        required
                        autocomplete="name"
                        class="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-white"
                        placeholder="Tu nombre"
                    />
                </div>

                <div class="space-y-2">
                    <label for="email" class="block font-medium">
                        Email
                    </label>
                    <input
                        id="email"
                        v-model="email"
                        type="email"
                        required
                        autocomplete="email"
                        class="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-white"
                        placeholder="Tu email"
                    />
                </div>
            </div>

            <div class="grid gap-5 sm:grid-cols-2">
                <div class="space-y-2">
                    <label for="commission-type" class="block font-medium">
                        Tipo de obra
                    </label>
                    <select
                        id="commission-type"
                        v-model="commissionType"
                        required
                        class="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-white"
                    >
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
                        Tamaño
                    </label>
                    <select
                        id="size"
                        v-model="size"
                        required
                        class="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-white"
                    >
                        <option value="small" class="bg-black">Pequeño</option>
                        <option value="medium" class="bg-black">Mediano</option>
                        <option value="large" class="bg-black">Grande</option>
                    </select>
                </div>
            </div>

            <div class="space-y-2">
                <label for="deadline" class="block font-medium">
                    Fecha deseada
                </label>
                <input
                    id="deadline"
                    v-model="deadline"
                    type="date"
                    class="w-full rounded-lg border border-white/20 bg-black/30 p-3 text-white"
                />
            </div>

            <div class="space-y-2">
                <label for="idea" class="block font-medium">
                    Describe tu idea
                </label>
                <textarea
                    id="idea"
                    v-model="idea"
                    rows="5"
                    minlength="20"
                    required
                    class="w-full resize-y rounded-lg border border-white/20 bg-black/30 p-3 text-white"
                    placeholder="Cuenta el tema, colores, estilo y referencias que tengas..."
                />
            </div>

            <button
                type="submit"
                class="w-full rounded-lg bg-white px-6 py-3 font-medium text-black transition hover:bg-white/80"
            >
                Enviar solicitud
            </button>

            <p
                v-if="submitted"
                role="status"
                class="rounded-lg border border-white/20 bg-white/10 p-4 text-center"
            >
                Gracias, {{ name }}. Tu solicitud ha sido registrada.
            </p>
        </form>
    </section>
</template>

<style scoped>
</style>