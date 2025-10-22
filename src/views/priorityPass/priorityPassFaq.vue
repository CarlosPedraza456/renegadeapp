<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.FAQ.backButton') }}</p>
				</template>
				<template v-if="!isDesktop" v-slot:right>
					<div class="header__button" @click="goToHelpCentre">
						<span class="icon-help header__button__icon"></span>
					</div>
				</template>
			</rng-header>
		</template>
		<article class="main-priorityPass">
			<section class="main-priorityPass_faq">
				<div class="main-priorityPass__desktop">
					<span class="main-priorityPass_title">{{ $t('priorityPass.FAQ.title') }}</span>
					<div v-if="isDesktop" class="header__button" @click="goToHelpCentre">
						<span class="icon-help header__button__icon"></span>
					</div>
				</div>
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
import { useRouter } from 'vue-router'
import { useIsDesktop } from '@/composables/useIsDesktop'

const { isDesktop } = useIsDesktop()

const router = useRouter()

const { t } = useI18n()

const faqItems = ref(
	Array.from({ length: 9 }, (_, i) => ({
		question: t(`priorityPass.FAQ.questions.question${i + 1}`),
		answer: t(`priorityPass.FAQ.questions.answer${i + 1}`),
		isOpen: false,
	}))
)

function goToHelpCentre() {
	router.push('/tabs/prioritypass/faq/helpcentre')
}
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins

=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.header__button
  border-radius: 24px
  background-color:  rgba(0, 133, 255, 0.50)
  cursor: pointer
  width: 34px
  height: 34px
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  transition: scale ease-out 0.1s, opacity ease-out 0.1s
  @include mixins.flex-center
  &__icon
    font-size: 18px

  &:not(:disabled):active
    scale: 0.98 0.98

  &:disabled
    opacity: 0.4

.main-priorityPass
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
  &_title
    color:  #F0ECEC
    @include mixins.p
    @include mixins.semi-bold

@include mixins.medium-huge
  .header__button
    width: 48px
    height: 48px
    &__icon
      font-size: 25px
  .main-priorityPass__desktop
    display: flex
    align-items: center
    justify-content: space-between
</style>
