<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true"> </rng-header>
		</template>
		<article class="main-welcome">
			<img src="@/assets/images/pendingPayment.svg" />
			<span class="main-welcome_pending">Pending Payment</span>
			<div class="main-welcome_price">
				<p class="h5 semi-bold">$10.00</p>
				<p class="main-welcome_text h7">to unlock the full Web3Card experience</p>
			</div>
			<PrimaryButton class="main-welcome_boton">Finish Payment</PrimaryButton>
			<span class="h7 extra-bold">I don't want a web3card anymore</span>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.main-welcome
  display: flex
  width: 100%
  align-items: center
  flex-direction: column
  gap: 24px
  padding: 16px
  padding-top: 123px
  position: relative
  &_boton
    width: 320px
  &_pending
    font-family: Satoshi
    font-weight: 500
    font-size: 24px
    line-height: 100%
    letter-spacing: 0%
    text-align: center
    color: rgba(252, 159, 51, 1)


  &_price
    display: flex
    flex-direction: column
    gap: 6px
    align-items: center
  &_text
    font-weight: 500
    font-size: 14px
    line-height: 22px
    letter-spacing: 0px
    text-align: center
    color: rgba(171, 143, 233, 1)
</style>
