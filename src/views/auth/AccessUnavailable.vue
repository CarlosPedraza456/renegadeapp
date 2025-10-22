<template>
	<main class="access-unavailable">
		<h5 class="access-unavailable__title extra-bold">{{ $t('accessUnavailable.logInUnavailable') }}</h5>
		<p class="access-unavailable__content extra-bold">{{ $t('accessUnavailable.tooManyFailedAttempts') }}</p>
		<p class="access-unavailable__contact extra-bold">{{ $t('accessUnavailable.contactSupport') }}</p>
		<a class="access-unavailable__mail extra-bold" href="mailto:support@myrenegade.net">support@myrenegade.net</a>

		<a class="access-unavailable__logout extra-bold" @click="logOut">{{$t('logOut.header')}}</a>
	</main>
</template>

<script setup lang="ts">
import { logOut } from '@/composables/auth/auth.utils'
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.access-unavailable
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: column
	gap: 4px
	position: absolute
	top: 0
	left: 0
	width: 100dvw
	height: 100dvh
	background: rgb(0 0 0 / 20%)
	backdrop-filter: blur(15px)
	animation: fade-in 0.5s ease-in-out
	@include mixins.flex-center

	&__contact
		color: variables.$grey-4
	&__mail
		padding-top: 4px
	&__logout
		position: absolute
		bottom: 100px


@include mixins.medium-huge
	.access-unavailable
		&__logout
			bottom: 300px !important
</style>
