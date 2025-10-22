// CtaCard.stories.ts
import { Meta, StoryFn } from '@storybook/vue3'
import CtaCard from '@/components/cards/CtaCard.vue'

export default {
	title: 'Components/Cards/CTA Card',
	component: CtaCard,
} as Meta<typeof CtaCard>

// Default Story
export const Default: StoryFn<typeof CtaCard> = () => ({
	components: { CtaCard },
	template: `
		<cta-card>
			<template #content>
				Default content goes here.
			</template>
			<template #ctaText>
				Default CTA text.
			</template>
		</cta-card>
	`,
})

// Story with Custom Content
export const CustomContent: StoryFn<typeof CtaCard> = () => ({
	components: { CtaCard },
	template: `
		<cta-card>
			<template #content>
				This is a custom content provided to the slot.
			</template>
			<template #ctaText>
				Default CTA text.
			</template>
		</cta-card>
	`,
})

// Story with Custom CTA Text
export const CustomCtaText: StoryFn<typeof CtaCard> = () => ({
	components: { CtaCard },
	template: `
		<cta-card>
			<template #content>
				Default content goes here.
			</template>
			<template #ctaText>
				Custom "Call to Action" text.
			</template>
		</cta-card>
	`,
})

// Story with Both Slots Customized
export const CustomContentAndCtaText: StoryFn<typeof CtaCard> = () => ({
	components: { CtaCard },
	template: `
		<cta-card>
			<template #content>
				This is a completely custom content for the card.
			</template>
			<template #ctaText>
				Custom "Call to Action" button text.
			</template>
		</cta-card>
	`,
})
