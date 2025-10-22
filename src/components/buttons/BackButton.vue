<template>
	<button class="back-button" @click="goBack">
		<span class="icon-back"></span>
	</button>
</template>

<script setup lang="ts">
import { useIonRouter } from '@ionic/vue'
import logger from '@/config/loggers'

interface IProps {
	useCb?: boolean
}

interface IEmits {
	(event: 'back'): void
}

const props = withDefaults(defineProps<IProps>(), {
	useCb: false,
})
const emit = defineEmits<IEmits>()

const router = useIonRouter()

function isAndroid() {
	return typeof Android !== 'undefined'
}

function goBack() {
	if (props.useCb) emit('back')
	else if (router.canGoBack()) router.back()
	else if (window?.webkit?.messageHandlers || isAndroid()) goToIban()
	else router.replace('/')
}

async function goToIban() {
	try {
		if (window?.webkit?.messageHandlers) await window.webkit.messageHandlers.backTapped.postMessage(null)
		else if (Android) Android?.backTapped()
	} catch (e) {
		logger.error(e)
		return e
	}
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.back-button
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  width: 32px
  height: 32px
  border-radius: 32px
  background: #2D1054
  font-size: 12px
  flex-shrink: 0
  @include mixins.flex-center

ion-toolbar
  display: flex
  gap: 8px
  backdrop-filter: blur(12px)
  -webkit-backdrop-filter: blur(12px)
  --background: transparent
  --ion-color-base: transparent !important
  --padding-bottom: 24px
  --padding-top: 24px
  --opacity: 1 !important
  min-height: 80px
  box-sizing: content-box

ion-header
  box-shadow: none !important


ion-title
<<<<<<< HEAD
  @include mixins.p
=======
>>>>>>> develop
  font-weight: 700
  padding: 0
  @include mixins.p

@include mixins.medium-huge
  .back-button
    width: 48px
    height: 48px
    font-size: 21px
</style>
