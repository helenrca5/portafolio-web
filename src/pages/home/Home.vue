<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { RouterLink } from 'vue-router';

</script>

<template>
<main class="relative min-h-screen w-full overflow-hidden bg-black text-white">


   <img class="absolute inset-0 h-full w-full object-cover object-center"
    src="/images/sappho.jpg"
    alt="Sappho"
   />

   <div class="absolute inset-0 bg-black/45">
   </div>
  <div class="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/40"></div>

  <section class="relative z-10 flex min-h-screen flex-col items-center justify-between px-5 py-10 sm:px-10 sm:py-14">
    <header class="w-full text-center">
      <p class="text-xs uppercase tracking-[0.4em] text-white/70 sm:text-sm">
      Art Portfolio
      </p>
    </header> 
    <div class="flex flex-col items-center text-center">
    <p class="mb-4 text-sm uppercase tracking-[0.3em] text-white/75">
    Bienvenido a mi portafolio
    </p>

    <h1 class="font-verdana text-4xl font-bold tracking-wide sm:text-6xl md:text-7xl lg:text-8xl">
    Helen Cedeño
    </h1>
    <div class="my-6 h-px w-20 bg-white/70"></div>

      <p class="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base md:text-lg">
      Explorando la creatividad a través del arte tradicional
      </p>
    </div>

    <nav class="flex w-full max-w-3xl flex-col items-center justify-center gap-4 sm:flex-row">

    <RouterLink
    to="/info"
    class="group flex w-full items-center justify-center gap-3 border border-white/60 bg-black/30 px-6 py-4 text-sm uppercase tracking-widest transition duration-300 hover:bg-white hover:text-black sm:w-1/3"
    >
    About me
    <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
    </RouterLink>

    <RouterLink
    to="/paintings"
    class="group flex w-full items-center justify-center gap-3 border border-white/60 bg-black/30 px-6 py-4 text-sm uppercase tracking-widest transition duration-300 hover:bg-white hover:text-black sm:w-1/3"
    >
    Previous works
    <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
    </RouterLink>

    <RouterLink
    to="/commissions"
    class="group flex w-full items-center justify-center gap-3 border border-white/60 bg-black/30 px-6 py-4 text-sm uppercase tracking-widest transition duration-300 hover:bg-white hover:text-black sm:w-1/3"
    >
    Commissions
    <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" />
    </RouterLink>

    </nav>

</section>
</main>



 
  
</template>


<style scoped>

.home {
  font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
}



</style>