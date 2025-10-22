<template>
	<div class="profile">
		<div class="profile__common-info">
			<p class="profile_name">{{user?.firstName}} {{user?.lastName}}</p>
			<p class="profile_email">{{user?.email}}</p>
		</div>


		<slot/>
	</div>
</template>

<script setup lang="ts">

import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
</script>

<style lang="sass" scoped>
.profile
	display: flex
	justify-content: space-between

	&__common-info
		display: flex
		flex-direction: column
		row-gap: 8px

	&_name
		color: var(--new-white-less-white, #F0ECEC) !important
		font-family: Satoshi, sans-serif !important
		font-size: 16px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important

	&_email
		color: var(--Grey-4, #C9C9C9) !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 400 !important
		line-height: 145% !important
</style>