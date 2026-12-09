//  Copyright (C) 2026 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'

import { NeSplitButton } from '../src/main'
import {
  faArrowUpRightFromSquare,
  faCircleArrowUp,
  faCirclePlus,
  faFileCsv,
  faFilePdf
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const meta = {
  title: 'Components/NeSplitButton',
  component: NeSplitButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A button with a second part that opens a list. Without `v-model` the items are other actions, such as other ways to create an object, and picking one emits `select`. With `v-model` they are alternatives of the main action, such as the addresses a system answers at: the list marks the one in use, and picking one also runs the main action unless `runOnSelect` is `false`. For actions that are not variants of a main one, use `NeDropdown`; to choose a value in a form, `NeListbox`. Its texts follow [Buttons and actions](https://nethesis.github.io/nebula-design-system/?page=writing-guidelines#buttons-and-actions) in the writing guidelines.'
      }
    }
  },
  args: {
    items: [
      { id: 'import', label: 'Import from CSV', icon: faCircleArrowUp },
      { id: 'sync', label: 'Sync from LDAP', description: 'Not configured', disabled: true }
    ],
    kind: 'secondary',
    size: 'md',
    disabled: false,
    loading: false,
    openMenuAriaLabel: 'Choose how to create'
  }
} satisfies Meta<typeof NeSplitButton>

export default meta
type Story = StoryObj<typeof meta>

const actionsTemplate = `<NeSplitButton v-bind="args">
  <template #prefix>
    <FontAwesomeIcon :icon="faCirclePlus" class="h-4 w-4" aria-hidden="true" />
  </template>
  Create user
</NeSplitButton>`

export const Default: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      return { args, faCirclePlus }
    },
    template: actionsTemplate
  }),
  args: {}
}

export const Primary: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      return { args, faCirclePlus }
    },
    template: actionsTemplate
  }),
  args: { kind: 'primary' }
}

const addressItems = [
  { id: 'https://fw.example.com:9090', label: 'Hostname fw.example.com' },
  { id: 'https://203.0.113.10:9090', label: 'Public IP 203.0.113.10' },
  { id: 'https://198.51.100.24:9090', label: 'WAN wan2 198.51.100.24', description: 'No answer' }
]

const alternativesTemplate = `<NeSplitButton v-bind="args" v-model="selected">
  <template #prefix>
    <FontAwesomeIcon :icon="faArrowUpRightFromSquare" class="h-4 w-4" aria-hidden="true" />
  </template>
  Open NethSecurity
</NeSplitButton>`

export const Alternatives: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      const selected = ref(addressItems[0].id)
      return { args, selected, faArrowUpRightFromSquare }
    },
    template: alternativesTemplate
  }),
  args: {
    kind: 'primary',
    items: addressItems,
    runOnSelect: true,
    openMenuAriaLabel: 'Choose address'
  }
}

const formatItems = [
  { id: 'csv', label: 'Export to CSV', icon: faFileCsv },
  { id: 'pdf', label: 'Export to PDF', icon: faFilePdf }
]

export const SelectOnly: Story = {
  render: (args) => ({
    components: { NeSplitButton },
    setup() {
      const selected = ref(formatItems[0].id)
      const label = () => formatItems.find((item) => item.id === selected.value)?.label
      return { args, selected, label }
    },
    template: '<NeSplitButton v-bind="args" v-model="selected">{{ label() }}</NeSplitButton>'
  }),
  args: {
    items: formatItems,
    runOnSelect: false,
    openMenuAriaLabel: 'Choose format'
  }
}

export const Disabled: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      return { args, faCirclePlus }
    },
    template: actionsTemplate
  }),
  args: { kind: 'primary', disabled: true }
}

export const Loading: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      return { args, faCirclePlus }
    },
    template: actionsTemplate
  }),
  args: { kind: 'primary', loading: true }
}

export const Sizes: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      return { args, faCirclePlus }
    },
    template: `<div class="flex flex-wrap items-center gap-4">
  <NeSplitButton v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" v-bind="args" :size="size">
    <template #prefix>
      <FontAwesomeIcon :icon="faCirclePlus" class="h-4 w-4" aria-hidden="true" />
    </template>
    Create user
  </NeSplitButton>
</div>`
  }),
  args: {}
}

const longAddressItems = [
  {
    id: 'https://nethsecurity-firewall-headquarters-milano.customer-domain.example.com:9090',
    label: 'Hostname nethsecurity-firewall-headquarters-milano.customer-domain.example.com'
  },
  {
    id: 'https://vpn-gateway-headquarters-milano.customer-domain.example.com:9090',
    label: 'Hostname vpn-gateway-headquarters-milano.customer-domain.example.com',
    description: 'No answer'
  },
  {
    id: 'https://[2001:db8:85a3::8a2e:370:7334]:9090',
    label: 'Public IPv6 2001:db8:85a3::8a2e:370:7334',
    description: 'No answer'
  },
  { id: 'https://192.168.1.1:9090', label: 'LAN 192.168.1.1' }
]

export const LongLabels: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      const selected = ref(longAddressItems[0].id)
      return { args, selected, faArrowUpRightFromSquare }
    },
    template: alternativesTemplate
  }),
  args: {
    kind: 'primary',
    items: longAddressItems,
    runOnSelect: true,
    openMenuAriaLabel: 'Choose address'
  },
  parameters: {
    docs: {
      description: {
        story:
          'The list grows up to 32rem. A longer label is cut with an ellipsis, and its description stays whole after it.'
      }
    }
  }
}

const rightEdgeTemplate = `<div class="flex justify-end">${actionsTemplate}</div>`

export const RightEdge: Story = {
  render: (args) => ({
    components: { NeSplitButton, FontAwesomeIcon },
    setup() {
      return { args, faCirclePlus }
    },
    template: rightEdgeTemplate
  }),
  args: {},
  parameters: {
    docs: {
      description: {
        story:
          'The list opens under the left edge of the button, or under its right edge when it would leave the screen.'
      }
    }
  }
}
