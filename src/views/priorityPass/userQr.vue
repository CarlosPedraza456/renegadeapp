<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.guestQR.backButton') }}</p>
				</template>
			</rng-header>
		</template>
		<article class="container">
			<img class="container__logo" src="@/assets/images/priorityPassLogo.svg" />
			<p class="container__title">{{ $t('priorityPass.guestQR.title') }}</p>

			<div class="container__qr">
				<section v-html="qrCode"></section>
			</div>

			<p class="container__text">{{ $t('priorityPass.guestQR.limitDate') }}</p>
			<p class="container__text container__text--data">05/04/25</p>

			<div class="container__pass">
				<div class="container__pass--column">
					<p class="container__pass--column__text">{{ $t('priorityPass.guestQR.yourEntries') }}</p>
					<p class="container__pass--column__text--status">{{ yourEntries }}</p>
				</div>
				<div class="container__pass--column">
					<p class="container__pass--column__text">{{ $t('priorityPass.guestQR.guestPassPrice') }}</p>
					<p class="container__pass--column__text--price">€{{ guestPassPrice }}</p>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { onMounted, ref, Ref, computed } from 'vue'
import * as QRCode from 'qrcode'
import { useRoute } from 'vue-router'

const qrCode: Ref<string | null> = ref(null)
const route = useRoute()
const yourEntries = computed(() => route.query.yourEntries || '-')
const guestPassPrice = computed(() => route.query.guestPassPrice || '-')

async function generateQrCode(value: string) {
	qrCode.value = await QRCode.toString(value, {
		margin: 0,
		color: { dark: '#ffffff', light: '#ffffff00' },
	})
}

onMounted(() => {
	generateQrCode('http://localhost:5173/tabs/prioritypasscard/guest/qr')
})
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
  margin: 65px 32px
  display: flex
  justify-content: center
  flex-direction: column
  align-items: center

  &__logo
    margin-bottom: 16px
    max-width: 155px
    max-height: 67px

  &__title
    margin-bottom: 24px
    color:  #F0ECEC
    font-family: Roboto, serif
    font-size: 18px !important
    font-weight: 500
    line-height: normal
    letter-spacing: 1.4px

  &__qr
    margin-bottom: 24px
    width: 230px
    height: 230px

  &__text
    color: #F0ECEC
    font-family: Roboto, serif
    font-size: 16px !important
    font-weight: 400
    line-height: normal
    letter-spacing: 1.4px
    &--data
      margin-bottom: 35px
  &__pass
    background-color:  rgba(0, 133, 255, 0.17)
    border: 0.5px solid rgba(183, 159, 250, 0.28)
    border-radius: 8px
    padding: 19px 30px
    display: flex
    justify-content: space-between
    width: 100%
    //gap: 40px
    &--column
      display: flex
      flex-direction: column
      gap: 8px
      justify-content: center
      align-items: center
      &__text
        color: #F0ECEC
        font-family: Roboto, serif
        font-size: 14px !important
        font-style: normal
        font-weight: 400
        line-height: normal
        letter-spacing: 0.196px
        &--status
          color:  #F0ECEC
          font-family: Roboto, serif
          font-size: 16px !important
          font-style: normal
          font-weight: 600
          line-height: normal
          letter-spacing: 0.224px
        &--price
          color: #F0ECEC
          font-family: Roboto, serif
          font-size: 14px !important
          font-style: normal
          font-weight: 700
          line-height: normal
          letter-spacing: 0.196px
</style>
