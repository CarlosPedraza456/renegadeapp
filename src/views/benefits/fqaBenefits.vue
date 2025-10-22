<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('faq.title') }}</p>
				</template>
			</rng-header>
		</template>
		<article class="main-benefits">
			<section class="main-benefits_faq">
				<span>{{ $t('faq.frequentlyAskedQuestions') }}</span>
				<FAQ :faqItems="faqItems"></FAQ>
			</section>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import FAQ from '@/components/general/faqPage.vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const faqItems = ref([
	{
		question: t('faq.whatAreBenefits'),
		answer: t('faq.whatAreBenefitsAnswer'),
		isOpen: false,
	},
	{
		question: 'How do I earn benefits?',
		answer: 'Benefits are included with your subscription plan. Depending on your subscription, you can receive a certain number of benefits per month.',
		isOpen: false,
	},
	{
		question: 'How can I redeem my benefits?',
		answer: 'You can redeem your benefits through the Benefits Hub. Simply select a partner, choose the benefit to apply, and it will be used in your next transaction.',
		isOpen: false,
	},
	{
		question: 'Can I change my benefits once they’re allocated?',
		answer: 'Yes! You can update or change your benefits each month, and remove them from a partner, provided they haven’t been allocated to a transaction yet.',
		isOpen: false,
	},
	{
		question: 'When do my benefits get applied?',
		answer: 'Your benefits will be applied to your next transaction with the partner provider you’ve selected. Make sure the transaction hasn’t been completed yet to ensure the benefit is applied.',
		isOpen: false,
	},
	{
		question: 'How many benefits can I use each month?',
		answer: 'The number of benefits available depends on your subscription tier. For example, the Voyager plan offers 3 benefits per month, which you can allocate to your preferred partners.',
		isOpen: false,
	},
	{
		question: 'Can I allocate my benefits for the next month in advance?',
		answer: 'Yes! You can allocate your benefits for the next month ahead of time, which will save you time when the new month starts.',
		isOpen: false,
	},
	{
		question: 'What happens if I don’t use all my benefits this month?',
		answer: 'If you don’t use all your benefits in the current month, they won’t roll over. However, you can allocate benefits for the next month if you want to plan ahead.',
		isOpen: false,
	},
	{
		question: 'Can I use my benefits on any partner?',
		answer: 'You can only use your benefits on the partners available in the app. These partners are categorized (e.g., technology, food, entertainment), and you can filter based on your preferences.',
		isOpen: false,
	},
	{
		question: 'What if I make a mistake and allocate a benefit to the wrong partner?',
		answer: 'If you allocate a benefit to the wrong partner, you can remove it and reallocate it to a different partner before the next transaction is processed.',
		isOpen: false,
	},
])
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.main-benefits
  padding: 0 16px
  margin-bottom: 50px
  display: flex
  align-items: center
  flex-direction: column
  gap: 24px
  position: relative
  &_faq
    display: flex
    flex-direction: column
    gap: 18px
    width: 100%
</style>
