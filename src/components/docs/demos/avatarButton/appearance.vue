<script setup lang="ts">
import { MdvAvatarButton } from '@mdv-ui/mdv'
import profileUrl from '@/assets/images/avatar-profile.png'
</script>

<template>
  <div class="flex flex-wrap items-center gap-4">
    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton :src="profileUrl" size="s" aria-label="Open Alex Lee's profile" />
      <span class="text-sm">Round · 32px avatar · 48px target</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        shape="rounded"
        aria-label="Open Alex Lee's profile"
      />
      <span class="text-sm">Rounded · 40px avatar</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        size="l"
        shape="square"
        aria-label="Open Alex Lee's profile"
      />
      <span class="text-sm">Square · 56px avatar</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        :size="36"
        radius="10px"
        aria-label="Open Alex Lee's profile"
      />
      <span class="text-sm">Custom · 36px avatar</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton
        :src="profileUrl"
        :border-width="3"
        aria-label="Open Alex Lee's profile with a 3px outline"
      />
      <span class="text-sm">Custom · 3px outline</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatarButton :src="profileUrl" disabled aria-label="Alex Lee's profile unavailable" />
      <span class="text-sm">Disabled</span>
    </div>
  </div>
</template>
