//  Copyright (C) 2024 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { NeCheckbox, NeTooltip } from '../src/main'

const meta = {
  title: 'Components/NeCheckbox',
  component: NeCheckbox,
  tags: ['autodocs'],
  parameters: {
    // Known accessibility violations: warnings, not failures, until they are fixed
    a11y: { test: 'todo' },
    docs: {
      description: {
        component:
          'A single checkbox, with a label and an optional description. To choose several among a few options, use `NeCheckboxCards`; for a setting that is turned on or off, `NeToggle`. Its label, helper text and validation messages follow [Forms](https://nethesis.github.io/nebula-design-system/?page=writing-guidelines#forms) in the writing guidelines.'
      }
    }
  },
  args: {
    label: 'Label',
    modelValue: true,
    disabled: false,
    disableSelectOnLabel: false,
    id: '',
    invalidMessage: ''
  }
} satisfies Meta<typeof NeCheckbox>

export default meta
type Story = StoryObj<typeof meta>

const template = '<NeCheckbox v-bind="args" />'

export const Default: Story = {
  render: (args) => ({
    components: { NeCheckbox },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {}
}

const templateWithSlot = '<NeCheckbox v-bind="args">Label using slot instead of prop</NeCheckbox>'

export const WithLabelSlot: Story = {
  render: (args) => ({
    components: { NeCheckbox },
    setup() {
      return { args }
    },
    template: templateWithSlot
  }),
  args: { label: '' }
}

export const Disabled: Story = {
  render: (args) => ({
    components: { NeCheckbox },
    setup() {
      return { args }
    },
    template: template
  }),
  args: { disabled: true }
}

const templateWithDescription =
  '<NeCheckbox v-bind="args"><span>Label</span><template #description>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</template></NeCheckbox>'

export const WithDescription: Story = {
  render: (args) => ({
    components: { NeCheckbox },
    setup() {
      return { args }
    },
    template: templateWithDescription
  }),
  args: {}
}

const templateDisableSelectOnLabel =
  '<NeCheckbox v-bind="args">I agree to the <a class="underline cursor-pointer text-primary-700 dark:text-primary-500">Terms and conditions</a></NeCheckbox>'

export const DisableSelectOnLabel: Story = {
  render: (args) => ({
    components: { NeCheckbox },
    setup() {
      return { args }
    },
    template: templateDisableSelectOnLabel
  }),
  args: { label: '', disableSelectOnLabel: true }
}

const templateWithTooltip =
  '<NeCheckbox v-bind="args">\
      <template #tooltip>\
        <NeTooltip>\
          <template #content>Tooltip</template>\
        </NeTooltip>\
      </template>\
    </NeCheckbox>'

export const WithTooltip: Story = {
  render: (args) => ({
    components: { NeCheckbox, NeTooltip },
    setup() {
      return { args }
    },
    template: templateWithTooltip
  }),
  args: {}
}

export const InvalidMessage: Story = {
  render: (args) => ({
    components: { NeCheckbox },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    modelValue: false,
    label: 'I agree to the Terms and conditions',
    invalidMessage: 'You need to agree to the Terms and conditions'
  }
}