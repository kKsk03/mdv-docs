<script setup lang="ts">
import { MdvList, MdvListItem, MdvListSubheader } from '@mdv-ui/mdv'

const projects = [
  { id: 'research', title: 'Research' },
  { id: 'prototype', title: 'Prototype' },
]
</script>

<template>
  <MdvList aria-label="Projects">
    <MdvListSubheader>
      <div class="flex w-full items-center justify-between gap-4">
        <span>Projects</span>
        <a
          href="https://m3.material.io/components/lists/overview"
          target="_blank"
          rel="noopener noreferrer"
          class="shrink-0 text-sm font-medium underline underline-offset-4"
        >
          View all
        </a>
      </div>
    </MdvListSubheader>
    <MdvListItem v-for="project in projects" :key="project.id" :headline="project.title" />
  </MdvList>
</template>
