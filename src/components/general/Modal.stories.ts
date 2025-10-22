import { Meta, StoryFn } from '@storybook/vue3'
import Modal from '@/components/general/Modal.vue'

export default {
	title: 'Components/general/Modal',
	component: Modal,
	argTypes: {
		modelValue: {
			control: { type: 'boolean' },
			description: 'Controls the visibility of the modal (v-model compatibility)',
		},
		disabledClose: {
			control: { type: 'boolean' },
			description: 'Prevents closing the modal when set to true',
		},
	},
} as Meta<typeof Modal>

const Template: StoryFn<typeof Modal> = (args) => ({
	components: { Modal },
	setup() {
		return { args }
	},
	methods: {
		onUpdateModelValue(value: boolean) {
			this.args.modelValue = value
		},
	},
	template: `
		<Modal
			v-bind="args"
			@update:modelValue="onUpdateModelValue"
		>
			<p style="color: white; text-align: center;">Modal Content</p>
		</Modal>
	`,
})

// Default story (No modifications)
export const Default = Template.bind({})
Default.args = {
	modelValue: false,
	disabledClose: false,
}

// Story for controlling the modal visibility using `modelValue`
export const OpenModal = Template.bind({})
OpenModal.args = {
	modelValue: true,
	disabledClose: false,
}

// Story to demonstrate `disabledClose`
export const DisabledClose = Template.bind({})
DisabledClose.args = {
	modelValue: true,
	disabledClose: true,
}
