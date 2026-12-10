<!--
  Copyright (C) 2026 Nethesis S.r.l.
  SPDX-License-Identifier: GPL-3.0-or-later
-->

<script lang="ts" setup>
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems
} from '@headlessui/vue'
import { type IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheck, faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { computed, getCurrentInstance, ref } from 'vue'
import NeButton, { type ButtonSize } from './NeButton.vue'

export type SplitButtonKind = 'primary' | 'secondary'

export interface NeSplitButtonItem {
  id: string
  label: string
  /**
   * Secondary text shown after the label, such as the status of the item.
   * A long label is cut first; the description only beyond two thirds of the
   * row, so keep it short.
   */
  description?: string
  icon?: IconDefinition
  disabled?: boolean
}

export interface Props {
  /**
   * The items of the menu. Without items the component is a plain button.
   * The menu is 32rem wide at most: a long label is cut with an ellipsis.
   */
  items: NeSplitButtonItem[]
  /**
   * The id of the item in use. With `v-model` the items are alternatives of
   * the main action and the menu marks the one in use; without it, the items
   * are other actions.
   */
  modelValue?: string
  kind?: SplitButtonKind
  size?: ButtonSize
  disabled?: boolean
  /** Also disables the menu, so that the action does not run twice. */
  loading?: boolean
  /**
   * With `v-model`: picking an item also runs the main action, as the color
   * button of a text editor. Set it to `false` to only change the item in use,
   * and show it in the label of the main button.
   */
  runOnSelect?: boolean
  /** The text for screen readers of the button that opens the menu, which shows only an icon. */
  openMenuAriaLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: undefined,
  kind: 'secondary',
  size: 'md',
  disabled: false,
  loading: false,
  runOnSelect: true,
  openMenuAriaLabel: 'Open menu'
})

const emit = defineEmits<{
  /**
   * The main button was clicked, or an item was picked with `runOnSelect`.
   * It sends the id in use, not a `MouseEvent`.
   */
  click: [id: string | undefined]
  /** An item was picked from the menu. */
  select: [id: string]
  'update:modelValue': [id: string]
}>()

// The mode follows the binding, not the value: a v-model that starts empty,
// while the product reads the item in use, is still a v-model. `v-model` and
// `@update:model-value` both compile to this listener.
const hasModelListener = !!getCurrentInstance()?.vnode.props?.['onUpdate:modelValue']
const isSelection = computed(() => hasModelListener || props.modelValue !== undefined)

const groupRef = ref<HTMLElement | null>(null)

// The menu is teleported to the body, so that a card or a table with hidden
// overflow does not cut it. It is placed when it opens, from the mouse or the
// keyboard, once it is in the page and before it is painted: as wide as the
// group at least, 32rem at most, under the left edge of the group, or under
// its right edge when it would leave the screen, and inside the screen anyway.
const MENU_MAX_WIDTH = 512
const SCREEN_MARGIN = 8

// the origin of the box the menu is positioned in, in viewport coordinates:
// the page, or the body if a product made it a containing block
function getContainingBlockOrigin(menu: HTMLElement) {
  const parent = menu.offsetParent as HTMLElement | null
  const bodyStyle = getComputedStyle(document.body)
  const isPageOrigin =
    !parent ||
    (parent === document.body && bodyStyle.position === 'static' && bodyStyle.transform === 'none')
  if (isPageOrigin) {
    return { x: -window.scrollX, y: -window.scrollY }
  }
  const rect = parent.getBoundingClientRect()
  return {
    x: rect.left + parent.clientLeft - parent.scrollLeft,
    y: rect.top + parent.clientTop - parent.scrollTop
  }
}

function placeMenu(el: Element) {
  const menu = el as HTMLElement
  const group = groupRef.value?.getBoundingClientRect()
  if (!group) {
    return
  }
  const viewportWidth = document.documentElement.clientWidth
  const maxWidth = Math.min(MENU_MAX_WIDTH, viewportWidth - 2 * SCREEN_MARGIN)
  menu.style.left = '0px'
  menu.style.maxWidth = `${maxWidth}px`
  menu.style.minWidth = `${Math.min(group.width, maxWidth)}px`
  // offsetWidth ignores the scale of the opening transition
  const width = menu.offsetWidth
  let x = group.left
  if (x + width > viewportWidth - SCREEN_MARGIN) {
    x = group.right - width
  }
  x = Math.max(SCREEN_MARGIN, Math.min(x, viewportWidth - SCREEN_MARGIN - width))
  const origin = getContainingBlockOrigin(menu)
  menu.style.left = `${x - origin.x}px`
  menu.style.top = `${group.bottom - origin.y}px`
}

const menuClasses =
  'absolute z-110 mt-1 max-h-60 overflow-auto rounded-md bg-white py-1 text-sm shadow-lg ring-1 ring-gray-200 focus:outline-hidden dark:bg-gray-950 dark:ring-gray-700'

function getItemClasses(active: boolean, disabled: boolean | undefined) {
  return [
    'flex w-full items-center gap-2 px-4 py-2 text-left select-none',
    active
      ? 'cursor-pointer bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-50'
      : disabled
        ? 'cursor-not-allowed text-gray-500 dark:text-gray-500'
        : 'text-gray-700 dark:text-gray-200'
  ]
}

// darker on the highlighted item, to keep the contrast on its background;
// whole, unless it would hide the label
function getDescriptionClasses(active: boolean) {
  return [
    'ml-1.5 max-w-2/3 shrink-0 truncate',
    active ? 'text-gray-600 dark:text-gray-300' : 'text-gray-500 dark:text-gray-400'
  ]
}

const chevronIconClasses = computed(() => (props.size === 'xs' ? 'h-3 w-3' : 'h-4 w-4'))

// the divider between the two parts: a line on the primary color; on the
// secondary kind, the rings of the two parts, drawn outside each of them, fall
// on the same pixel when 1px apart
const chevronClasses = computed(() => [
  'relative rounded-l-none focus:z-10',
  props.kind === 'primary' ? 'border-l border-white/40 dark:border-gray-950/40' : 'ml-px'
])

function onMainClick() {
  emit('click', props.modelValue)
}

// Headless UI 1.7 loses the focus when an item of the menu is picked with the
// keyboard: the focused menu leaves the page at the end of its transition.
// Give it back to the menu button, unless the action moved it somewhere else,
// such as a modal.
function restoreMenuFocus() {
  if (!document.activeElement || document.activeElement === document.body) {
    groupRef.value?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus()
  }
}

function onSelectionChange(id: string) {
  emit('update:modelValue', id)
  emit('select', id)
  if (props.runOnSelect) {
    emit('click', id)
  }
}
</script>

<template>
  <div ref="groupRef" class="inline-flex">
    <NeButton
      :kind="kind"
      :size="size"
      :disabled="disabled"
      :loading="loading"
      :class="['relative focus:z-10', { 'rounded-r-none': items.length }]"
      @click="onMainClick()"
    >
      <template v-if="$slots.prefix" #prefix>
        <slot name="prefix" />
      </template>
      <slot />
    </NeButton>
    <template v-if="items.length">
      <!-- alternatives: a listbox, whose options tell screen readers which one
           is selected -->
      <Listbox
        v-if="isSelection"
        as="div"
        class="flex"
        :model-value="modelValue"
        :disabled="disabled || loading"
        @update:model-value="onSelectionChange"
      >
        <ListboxButton :as="NeButton" :kind="kind" :size="size" :class="chevronClasses">
          <span class="sr-only">{{ openMenuAriaLabel }}</span>
          <FontAwesomeIcon :icon="faChevronDown" :class="chevronIconClasses" aria-hidden="true" />
        </ListboxButton>
        <Teleport to="body">
          <transition
            enter-active-class="transition ease-out duration-100"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
            @enter="placeMenu"
          >
            <ListboxOptions :class="menuClasses">
              <ListboxOption
                v-for="item in items"
                :key="item.id"
                v-slot="{ active, selected }"
                :value="item.id"
                :disabled="item.disabled"
                as="template"
              >
                <li :class="getItemClasses(active, item.disabled)">
                  <FontAwesomeIcon
                    v-if="item.icon"
                    :icon="item.icon"
                    aria-hidden="true"
                    class="h-4 w-4 shrink-0"
                  />
                  <span class="flex min-w-0 grow">
                    <span :class="['truncate', { 'font-medium': selected }]">{{ item.label }}</span>
                    <template v-if="item.description">{{ ' ' }}</template>
                    <span v-if="item.description" :class="getDescriptionClasses(active)">
                      {{ item.description }}
                    </span>
                  </span>
                  <!-- the space of the check is kept, so that the labels do
                       not move when the selection changes -->
                  <span class="flex w-4 shrink-0 justify-end">
                    <FontAwesomeIcon
                      v-if="selected"
                      :icon="faCheck"
                      aria-hidden="true"
                      class="text-primary-700 dark:text-primary-500 h-4 w-4"
                    />
                  </span>
                </li>
              </ListboxOption>
            </ListboxOptions>
          </transition>
        </Teleport>
      </Listbox>
      <!-- other actions: a menu -->
      <Menu v-else as="div" class="flex">
        <MenuButton
          :as="NeButton"
          :kind="kind"
          :size="size"
          :disabled="disabled || loading"
          :class="chevronClasses"
        >
          <span class="sr-only">{{ openMenuAriaLabel }}</span>
          <FontAwesomeIcon :icon="faChevronDown" :class="chevronIconClasses" aria-hidden="true" />
        </MenuButton>
        <Teleport to="body">
          <transition
            enter-active-class="transition ease-out duration-100"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
            @enter="placeMenu"
            @after-leave="restoreMenuFocus()"
          >
            <MenuItems :class="menuClasses">
              <MenuItem
                v-for="item in items"
                :key="item.id"
                v-slot="{ active }"
                :disabled="item.disabled"
                as="template"
              >
                <button
                  type="button"
                  :class="getItemClasses(active, item.disabled)"
                  @click="emit('select', item.id)"
                >
                  <FontAwesomeIcon
                    v-if="item.icon"
                    :icon="item.icon"
                    aria-hidden="true"
                    class="h-4 w-4 shrink-0"
                  />
                  <span class="flex min-w-0 grow">
                    <span class="truncate">{{ item.label }}</span>
                    <template v-if="item.description">{{ ' ' }}</template>
                    <span v-if="item.description" :class="getDescriptionClasses(active)">
                      {{ item.description }}
                    </span>
                  </span>
                </button>
              </MenuItem>
            </MenuItems>
          </transition>
        </Teleport>
      </Menu>
    </template>
  </div>
</template>
