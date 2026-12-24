<script setup lang="ts">
import { ref } from 'vue'
import { MdvAvatarButton } from '@mdv-ui/mdv'
import profileUrl from '@/assets/images/avatar-profile.png'

const message = ref('No profile action yet.')
</script>

<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap items-center gap-4">
      <MdvAvatarButton
        :src="profileUrl"
        aria-label="Open Alex Lee's profile"
        @click="message = 'Alex Lee profile opened.'"
      />
      <MdvAvatarButton
        :src="profileUrl"
        aria-label="Open Alex Lee's profile in a new view"
        type="button"
        @click="message = 'The profile action used a native button.'"
      />
    </div>
    <p class="text-sm text-mdv-on-surface-variant" role="status">{{ message }}</p>
  </div>
</template>
