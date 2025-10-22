<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.settings.backButton') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="container">
			<FullScreenLoader v-model="isLoading" />

			<base-card @click="goToReplaceCard">
				<div class="container__option">
					<p class="container__option__text">{{ $t('priorityPass.settings.option') }}</p>
					<span class="icon-arrow-next" style="font-size: 8px"></span>
				</div>
			</base-card>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useRouter } from 'vue-router'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { ref } from 'vue'

const router = useRouter()

const isLoading = ref(false)

function goToReplaceCard() {
	router.push({ name: 'priorityPassReplaceCard' })
}

// const cancelMember = async () => {
// 	try {
// 		isLoading.value = true
// 		await PriorityPassGateway.cancelMember()
// 		await userStore.fetchUser()
//
// 		isLoading.value = false
// 		await Toasts.invokeSuccessToast({
// 			message: t('priorityPass.addCard.successToast'),
// 			position: 'bottom',
// 		})
//
// 		await router.push({ name: 'home' })
// 	} catch (e) {
// 		isLoading.value = false
// 		await Toasts.invokeErrorToast({
// 			message: t('priorityPass.addCard.errorToast'),
// 			position: 'bottom',
// 		})
// 	}
// }
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.container
  padding: 0 24px
  display: flex
  flex-direction: column
  gap: 8px
  &__option
    display: flex
    justify-content: space-between
    align-items: center
    &__text
      @include mixins.h7
      @include mixins.extra-bold
<<<<<<< HEAD
      color:  #F0ECEC
      line-height: normal
=======

      &
        color:  #F0ECEC
        line-height: normal
>>>>>>> develop
</style>
