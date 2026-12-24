<script setup lang="ts">
import { MdvAvatar } from '@mdv-ui/mdv'
import profileUrl from '@/assets/images/avatar-profile.png'
</script>

<template>
  <div class="flex flex-wrap items-center gap-6">
    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" size="s" />
      <span class="text-sm">Round · 32px</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" shape="rounded" />
      <span class="text-sm">Rounded · 40px</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" size="l" shape="square" />
      <span class="text-sm">Square · 56px</span>
    </div>

    <div class="grid justify-items-center gap-2">
      <MdvAvatar :src="profileUrl" :size="36" radius="10px" />
      <span class="text-sm">Custom · 36px</span>
    </div>
  </div>
</template>
