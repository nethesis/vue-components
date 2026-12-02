<!--
  Copyright (C) 2024 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import NeSkeleton from './NeSkeleton.vue'
import NeInlineNotification from './NeInlineNotification.vue'
import NeDropdown, { type NeDropdownItem } from './NeDropdown.vue'
import { computed, onMounted, useSlots, type PropType } from 'vue'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { warnDeprecated } from '../lib/utils'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  /**
   * The icon shown at the top right, imported from its package (e.g. `faHeart` from
   * `@fortawesome/free-solid-svg-icons`).
   *
   * Deprecated: an array of strings (e.g. `['fas', 'heart']`) still works, but it needs the icon
   * registered with `library.add()` and will be removed in a future release. Not marked with the
   * deprecated tag, which would mark the whole prop.
   */
  icon: {
    type: [Object, Array] as PropType<IconDefinition | string[]>,
    default: undefined
  },
  loading: {
    type: Boolean
  },
  skeletonLines: {
    type: Number,
    default: 4
  },
  errorTitle: {
    type: String,
    default: ''
  },
  errorDescription: {
    type: String,
    default: ''
  },
  menuItems: {
    type: Array<NeDropdownItem>,
    default: () => []
  },
  alternateBackground: {
    type: Boolean
  },
  uppercaseTitle: {
    type: Boolean
  }
})

const slots = useSlots()

// an empty array is "no icon", as it was the default value of the prop
const hasIcon = computed(() => {
  return Array.isArray(props.icon) ? props.icon.length > 0 : props.icon != null
})

const isHeaderShown = computed(() => {
  return props.title || slots.title || hasIcon.value || slots.topRight || props.menuItems?.length
})

onMounted(() => {
  if (Array.isArray(props.icon) && props.icon.length > 0) {
    warnDeprecated(
      'NeCard',
      'Passing the "icon" prop as an array of strings is deprecated and will be removed in a future release. Please pass the imported icon (e.g. faHeart from @fortawesome/free-solid-svg-icons).'
    )
  }
})
</script>

<template>
  <div
    :class="[
      `overflow-hidden px-4 py-5 text-sm text-gray-700 sm:rounded-lg sm:px-6 sm:shadow dark:text-gray-200`,
      props.alternateBackground ? 'bg-gray-50 dark:bg-gray-900' : 'bg-white dark:bg-gray-950'
    ]"
  >
    <!-- header -->
    <div v-if="isHeaderShown" class="flex justify-between">
      <!-- title -->
      <div class="mb-3 flex items-center gap-1">
        <h3
          v-if="title || $slots.title"
          :class="[
            'leading-6 font-medium text-gray-900 dark:text-gray-50',
            { uppercase: uppercaseTitle }
          ]"
        >
          <span v-if="title">
            {{ title }}
          </span>
          <slot v-if="$slots.title" name="title"></slot>
        </h3>
        <span v-if="$slots.titleTooltip" class="ml-1">
          <slot name="titleTooltip"></slot>
        </span>
      </div>
      <!-- icon -->
      <FontAwesomeIcon
        v-if="hasIcon && icon"
        :icon="icon"
        class="h-6 w-6 shrink-0 text-gray-400 dark:text-gray-600"
      />
      <!-- top-right slot (e.g. for kebab menu) -->
      <div
        v-if="$slots.topRight || menuItems?.length"
        class="relative -top-1.5 -right-1.5 flex items-center"
      >
        <div v-if="$slots.topRight">
          <slot name="topRight"></slot>
        </div>
        <!-- top-right menu -->
        <div v-if="menuItems?.length">
          <NeDropdown :items="menuItems" :align-to-right="true" />
        </div>
      </div>
    </div>
    <!-- description and content -->
    <div class="flex h-full flex-row items-center justify-between">
      <!-- min-w-0: a flex item never shrinks below its content, so a wide child (a table)
           would push the card past its container instead of scrolling inside it -->
      <div class="h-full min-w-0 grow">
        <NeSkeleton v-if="loading" :lines="skeletonLines"></NeSkeleton>
        <NeInlineNotification
          v-else-if="errorTitle"
          kind="error"
          :title="errorTitle"
          :description="errorDescription"
        />
        <template v-else>
          <div v-if="description" class="mb-3 text-gray-500 dark:text-gray-400">
            {{ description }}
          </div>
          <slot></slot>
        </template>
      </div>
    </div>
  </div>
</template>
