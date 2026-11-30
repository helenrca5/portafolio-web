<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { RouterLink } from 'vue-router';

</script>

<template>
<main class="relative flex min-h-screen w-full max-w-none flex-col items-center overflow-x-hidden">
  <div class="relative z-20 w-full bg-black/70 px-6 py-3 text-center">
    <h1 class="relative z-10 text-3xl text-white font-verdana">
      Helen Cedeño
    </h1>
  </div>

   <img class="relative h-[70svh] w-full object-cover sm:h-[75svh] lg:h-[82svh]"
    src="/images/sappho.jpg"
    alt="Sappho"
   />

  <div class="relative z-20 -mt-20 flex flex-col items-center justify-center gap-4 sm:-mt-24 sm:flex-row">
    <Button
    class=" relative mr-2 w-45 text-white opacity-70">
    <RouterLink to="/info" class="text-white">
    Get to know me
    </RouterLink>
    </Button>

    <Button
    class=" relative mr-2 w-45 md:py-5 md:px-6 opacity-70"
    variant="default"
    >
    <RouterLink to="/paintings">
    Previous works
    </RouterLink>
    </Button>

    <Button
    class=" relative mr-2 w-45 md:py-5 md:px-6 opacity-70"
    variant="default"
    >
    <RouterLink to="/commissions">
    Commissions
    </RouterLink>
    </Button>
  </div>
</main>




 
  
</template>


<style scoped>

.home {
  font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
}



</style>