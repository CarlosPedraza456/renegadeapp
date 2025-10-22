import CountdownTimer from '@/components/general/CountdownTimer.vue'

export default {
	title: 'Components/general/CountdownTimer',
	component: CountdownTimer,
	argTypes: {
		expiryDate: {
			control: { type: 'date' },
			description: 'The date and time when the timer should expire, in a string format.',
		},
		onExpired: { action: 'expired', description: 'Emitted when the timer expires.' },
	},
}

const currentDateTime = new Date()
const defaultExpiryDate = new Date(currentDateTime.getTime() + 5 * 60 * 1000).toISOString() // 5 minutes from now
const expiredDate = new Date(currentDateTime.getTime() - 5 * 60 * 1000).toISOString() // 5 minutes in the past

export const Default = (args: any) => ({
	components: { CountdownTimer },
	setup() {
		return { args }
	},
	template: '<CountdownTimer v-bind="args" />',
})
Default.args = {
	expiryDate: defaultExpiryDate,
}

export const TimerNotExpired = (args: any) => ({
	components: { CountdownTimer },
	setup() {
		return { args }
	},
	template: '<CountdownTimer v-bind="args" />',
})
TimerNotExpired.args = {
	expiryDate: defaultExpiryDate,
}

export const TimerExpired = (args: any) => ({
	components: { CountdownTimer },
	setup() {
		return { args }
	},
	template: '<CountdownTimer v-bind="args" />',
})
TimerExpired.args = {
	expiryDate: expiredDate,
}
