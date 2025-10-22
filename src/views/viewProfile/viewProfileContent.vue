<template>
	<article class="addBeneficiary">
		<section class="addBeneficiary_form">
			<FormKit :key="user" type="form" class="addBeneficiary_form">
				<!-- Date of Birth -->
				<FormKit
					type="text"
					name="Dateofbirth"
					label="Date of birth"
					:value="user?.dateOfBirth"
					:validation="'required'"
					readonly />

				<!-- Email -->
				<FormKit type="email" name="email" label="Email" :value="user?.email" readonly />

				<!-- Country -->
				<FormKit type="text" name="Country" label="Country" :value="user?.countries?.name" readonly />

				<!-- Address Line 1 -->
				<FormKit type="text" name="addressline1" label="Address line 1" :value="user?.addressLine1" readonly />

				<!-- Address Line 2 -->
				<FormKit type="text" name="addressline2" label="Address line 2" :value="user?.addressLine2" readonly />

				<!-- Postcode -->
				<FormKit type="text" name="postcode" label="Post code" :value="user?.postCode" readonly />

				<!-- City -->
				<FormKit type="text" name="City" label="City" :value="user?.city" readonly />

				<!-- Phone Number -->
				<FormKit type="tel" name="Phonenumber" label="Phone number" :value="user?.phone" readonly />
			</FormKit>
		</section>

		<!-- <primary-button :loading="isLoading" @click="saveChanges">
		Add new beneficiary
	</primary-button> -->
	</article>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user.store'
import { onMounted } from 'vue'
const userStore = useUserStore()
const { user } = storeToRefs(userStore)

onMounted(async () => {
	await userStore.fetchUser()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.addBeneficiary
	display: grid
	grid-template-rows:  1fr auto
	padding: 0 24px 48px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	//margin-bottom: 250px
	&_card
		width: 100%
		height: 79px
		border-radius: 8px
		border: 0.5px
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 6px
		font-size: 12px
		font-weight: 400
		line-height: 16.2px
		color: variables.$orange-renegade
<<<<<<< HEAD
		& .icon-info
			@include mixins.h8
			font-weight: 500
			color: variables.$orange-renegade
=======
		@include mixins.flex-center
		& .icon-info
			font-weight: 500
			color: variables.$orange-renegade
			@include mixins.h8
>>>>>>> develop

	&_form
		display: flex
		flex-direction: column
		gap: 24px
</style>
