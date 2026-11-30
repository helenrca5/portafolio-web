<script setup lang="ts">
import { RouterLink } from 'vue-router'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
</script>

<template>
  <main class="min-h-screen">
    <header class="w-full border-b border-white/15 bg-black/55 px-4 py-3">
      <NavigationMenu class="mx-auto max-w-5xl">
        <NavigationMenuList class="flex-wrap gap-1">
          <NavigationMenuItem>
            <NavigationMenuLink as-child>
              <RouterLink to="/" class="text-white">Home</RouterLink>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink as-child>
              <RouterLink to="/paintings" class="text-white">Previous works</RouterLink>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink as-child>
              <RouterLink to="/comm" class="text-white">Commisions</RouterLink>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>

    <section class="px-6 py-10">
      <h1 class="text-3xl font-semibold text-white">Get to know me</h1>
    </section>
  </main>
</template>
