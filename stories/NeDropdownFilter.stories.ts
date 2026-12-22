//  Copyright (C) 2024 Nethesis S.r.l.
//  SPDX-License-Identifier: GPL-3.0-or-later

import { ref } from 'vue'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { NeDropdownFilter, NeButton, FilterOption } from '../src/main'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

const defaultOptions = [
  {
    id: 'option1',
    label: 'Option 1'
  },
  {
    id: 'option2',
    label: 'Option 2'
  },
  {
    id: 'option3',
    label: 'Option 3',
    disabled: true
  },
  {
    id: 'option4',
    label: 'Option 4'
  },
  {
    id: 'option5',
    label: 'Option 5'
  },
  {
    id: 'option6',
    label: 'Option 6'
  }
]

const meta = {
  title: 'Components/NeDropdownFilter [Deprecated]',
  component: NeDropdownFilter,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Deprecated: use NeDropdownFilterV2 instead. This component will be removed in a future release. NeDropdownFilterV2 has the same props and events, but its `v-model` holds the selected options, not their ids. The types `FilterOption` and `FilterOptionGroup` become `NeDropdownFilterV2Option` and `NeDropdownFilterV2OptionGroup`.'
      }
    }
  },
  argTypes: {
    kind: { control: 'inline-radio', options: ['radio', 'checkbox'] },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] }
  },
  args: {
    label: 'Filter label',
    options: defaultOptions,
    kind: 'checkbox',
    clearFilterLabel: 'Clear selection',
    openMenuAriaLabel: 'Open filter',
    showClearFilter: true,
    showSelectionCount: true,
    showRadioSelection: false,
    noOptionsLabel: 'No options',
    showOptionsFilter: false,
    clearSearchLabel: 'Clear',
    optionsFilterPlaceholder: 'Filter options',
    maxOptionsShown: 25,
    moreOptionsHiddenLabel: 'Continue typing to show more options',
    alignToRight: false,
    size: 'md',
    disabled: false,
    id: '',
    externalFilter: false,
    loadingOptions: false,
    customActionLabel: ''
  }
} satisfies Meta<typeof NeDropdownFilter>

export default meta
type Story = StoryObj<typeof meta>

const template = '<NeDropdownFilter v-bind="args" />'

export const CheckboxOptions: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {}
}

export const RadioOptions: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    kind: 'radio'
  }
}

export const RadioWithSelectionShown: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    kind: 'radio',
    showRadioSelection: true
  }
}

export const OptionsWithDescription: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    options: [
      {
        id: 'option1',
        label: 'Option 1',
        description: 'Description for option 1',
        disabled: false
      },
      {
        id: 'option2',
        label: 'Option 2',
        description: 'Description for option 2',
        disabled: false
      },
      {
        id: 'option3',
        label: 'Option 3',
        description: 'Description for option 3',
        disabled: true
      },
      {
        id: 'option4',
        label: 'Option 4',
        description: 'Description for option 4',
        disabled: false
      }
    ]
  }
}

export const NoClearFilter: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    kind: 'checkbox',
    showClearFilter: false
  }
}

const alignToRightTemplate = `<div class="flex justify-end w-72">
  <NeDropdownFilter v-bind="args" />
</div>`

export const AlignToRight: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: alignToRightTemplate
  }),
  args: { alignToRight: true }
}

export const Disabled: Story = {
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    disabled: true
  }
}

const withSlotTemplate = `<NeDropdownFilter v-bind="args">
  <template #button>
    <span class="text-gray-700 dark:text-gray-100">
      Button slot
    </span>
  </template>
</NeDropdownFilter>`

export const ButtonSlot: Story = {
  render: (args) => ({
    components: { NeDropdownFilter, NeButton, FontAwesomeIcon },
    setup() {
      return { args }
    },
    template: withSlotTemplate
  }),
  args: {}
}

export const NoOptions: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    options: []
  }
}

export const ShowOptionsFilter: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    showOptionsFilter: true
  }
}

const manyOptions: FilterOption[] = []

for (let i = 0; i < 150; i++) {
  manyOptions.push({ id: i.toString(), label: `Option ${i}` })
}

export const GroupedOptions: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    showOptionsFilter: true,
    options: [
      {
        group: 'NethServer',
        options: [
          { id: 'ns8:latest', label: 'latest' },
          { id: 'ns8:3.18.0-dev.1', label: '3.18.0-dev.1' },
          { id: 'ns8:3.17.1', label: '3.17.1' },
          { id: 'ns8:3.17.0-dev.6', label: '3.17.0-dev.6' }
        ]
      },
      {
        group: 'NethSecurity',
        options: [
          { id: 'nsec:8.7.1-monitoring', label: '8.7.1-monitoring' },
          { id: 'nsec:8.7.1-dev', label: '8.7.1-dev+504e1c0eb' },
          { id: 'nsec:8.7.1', label: '8.7.1' }
        ]
      }
    ]
  }
}

export const ManyOptions: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    options: manyOptions
  }
}

export const ExternalFilter: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      const options = ref(defaultOptions)

      function onSearch(query: string) {
        options.value = defaultOptions.filter((o) =>
          o.label.toLowerCase().includes(query.toLowerCase())
        )
      }

      return { args, options, onSearch }
    },
    template: '<NeDropdownFilter v-bind="args" :options="options" @search="onSearch" />'
  }),
  args: {
    externalFilter: true,
    showOptionsFilter: true
  }
}

export const LoadingOptions: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      return { args }
    },
    template: template
  }),
  args: {
    showOptionsFilter: true,
    externalFilter: true,
    loadingOptions: true
  }
}

export const CustomAction: Story = {
  parameters: { a11y: { test: 'todo' } },
  render: (args) => ({
    components: { NeDropdownFilter },
    setup() {
      function onCustomAction() {
        alert('Custom action triggered!')
      }
      return { args, onCustomAction }
    },
    template: '<NeDropdownFilter v-bind="args" @custom-action="onCustomAction" />'
  }),
  args: {
    customActionLabel: 'Custom action'
  }
}
