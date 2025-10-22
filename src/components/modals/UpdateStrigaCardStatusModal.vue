<script lang="ts" setup>
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import { computed, nextTick, ref, watch } from 'vue'

import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import { closeVirtualCard, linkAccountToCard, reportMissingCard, softBlockCard, unblockCard } from '@/api/striga/FetchStrigaCards'
import { useProxyModel } from '@/composables/useProxyModel'
import { useStriga } from '@/stores/striga.store'
import { CurrencyStriga, IAccountStriga } from '@/models/striga'
import { useI18n } from 'vue-i18n'
import { resolveImageUrl } from '@/composables/imageUtils'
import { CardType } from '@/models/commons/cards/CardType.enum'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { CardBlockType } from '@/models/commons/cards/CardBlockType.enum'
import { driver } from 'driver.js'
import { useStorage } from '@vueuse/core'
import { Toasts } from '@/composables/Toasts'
import { App } from '@capacitor/app'

interface IProps {
	modelValue: boolean
}

interface IEmits {
	(e: 'update:model-value', value: boolean): void
	(e: 'update-cards'): void
}

const props = withDefaults(defineProps<IProps>(), {})

const emits = defineEmits<IEmits>()

const switcherEl = ref<Element | null>(null)
const SwitcherCardLinked = useStorage<boolean>('popOverSelectStrigaAccount', false)

const isModalOpen = useProxyModel(props, 'modelValue')

const isOpenSelectAccountModal = ref(false)
const isLoading = ref(false)
const selectedAccount = ref<IAccountStriga | null>(null)
const selectedNextStatus = ref<string | null>(null)
const isOpenConfirmSelectAccountModal = ref(false)
const isOpenConfirmSelectStatusFreezeModal = ref(false)
const isOpenConfirmSelectStatusStolenModal = ref(false)
const isOpenConfirmSelectStatusCloseModal = ref(false)
const isOpenConfirmSelectStatusActiveModal = ref(false)

const { t } = useI18n()
const closeModal = () => {
	isModalOpen.value = false
}

const strigaStore = useStriga()
const { strigaWallet } = storeToRefs(strigaStore)

const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const stateForm = ref({
	accountId: '',
})

const isConfirmOperationStepEnabled = ref(false)

const accounts = computed<IAccountStriga[]>(() => {
	if (!strigaWallet.value) return []

	return Object.values(strigaWallet.value.accounts)
})

const accountOptions = computed<{ value: string; label: string }[]>(() => {
	if (!strigaWallet.value) return []

	return accounts.value.map(({ currency, accountId }) => ({ label: currency, value: accountId }))
})

const openModalSelectAccount = () => {
	isOpenSelectAccountModal.value = true
	closeModal()
}
const closeModalSelectAccount = () => {
	isOpenSelectAccountModal.value = false
}

const openModalConfirmSelectAccount = (account: IAccountStriga) => {
	isOpenConfirmSelectAccountModal.value = true

	selectedAccount.value = account
	closeModalSelectAccount()
}
const closeModalConfirmSelectAccount = () => {
	selectedAccount.value = null
	isOpenConfirmSelectAccountModal.value = false
}

const closeModalConfirmSelectStatusFreeze = () => {
	//selectedAccount.value = null
	selectedNextStatus.value = null
	isOpenConfirmSelectStatusFreezeModal.value = false
}

const closeModalConfirmSelectStatusStolen = () => {
	//selectedAccount.value = null
	selectedNextStatus.value = null
	isOpenConfirmSelectStatusStolenModal.value = false
}
const openModalConfirmSelectStatusStolen = () => {
	isOpenConfirmSelectStatusStolenModal.value = true
	closeModal()
}

const closeModalConfirmSelectStatusClose = () => {
	//selectedAccount.value = null
	selectedNextStatus.value = null
	isOpenConfirmSelectStatusCloseModal.value = false
}

const closeModalConfirmSelectStatusActive = () => {
	//selectedAccount.value = null
	selectedNextStatus.value = null
	isOpenConfirmSelectStatusActiveModal.value = false
}

const choseOptions = (item: { key: string; title: string; reverse: string; action: () => void }) => {
	selectedNextStatus.value = item.key
	item.action()

	closeModal()
}

const currentType = computed(() => {
	if (selectedCard.value.status === CardStatus.ACTIVE) return 'Active'

	if (selectedCard.value.status === CardStatus.BLOCKED && selectedCard.value.blockType === CardBlockType.BLOCKEDBYCLIENT) return 'Freeze'

	return ''
})

const options = computed(() => {
	const items = [
		{
			key: 'Active',
			title: t('cardStatus.ACTIVE'),
			action: () => {
				if (currentType.value !== 'Freeze') return

				isOpenConfirmSelectStatusActiveModal.value = true
			},
		},
		{
			key: 'Freeze',
			title: t('cardStatus.FROZEN'),

			action: () => {
				if (currentType.value !== 'Active') return

				isOpenConfirmSelectStatusFreezeModal.value = true
			},
		},
	]

	if (selectedCard.value.cardType === CardType.VIRTUAL)
		items.push({
			key: 'Close',
			title: t('cardStatus.BLOCK'),
			action: () => {
				isOpenConfirmSelectStatusCloseModal.value = true
			},
		})

	return items
})

const allOptionsSelect = computed<Record<CurrencyStriga, { title: string; subtitle: string }>>(() => ({
	[CurrencyStriga.BNB]: {
		subtitle: 'BNB',
		title: 'BNB',
	},
	[CurrencyStriga.BTC]: {
		subtitle: 'BTC',
		title: 'BTC',
	},
	[CurrencyStriga.EUR]: {
		subtitle: 'EUR',
		title: 'EUR',
	},
	[CurrencyStriga.ETH]: {
		subtitle: 'ETH',
		title: 'Ethereum',
	},
	[CurrencyStriga.USDT]: {
		subtitle: 'USDT',
		title: 'Tether',
	},
	[CurrencyStriga.USDC]: {
		subtitle: 'USDC',
		title: 'USDC Coin',
	},
	[CurrencyStriga.MATIC_POLYGON]: {
		subtitle: 'MATIC',
		title: 'MATIC_POLYGON',
	},
}))

const reportStolenCard = async () => {
	isLoading.value = true

	try {
		if (!selectedCard.value) return

		await reportMissingCard(selectedCard.value.id)

		await strigaStore.loadWallet(true)

		closeModal()
	} catch (e) {
		logger.error(e)
	} finally {
		emits('update-cards')
		closeModalConfirmSelectAccount()
		closeModalConfirmSelectStatusStolen()
		isLoading.value = false
	}
}

const onFreezeCard = async () => {
	isLoading.value = true

	try {
		if (!selectedCard.value) return

		await softBlockCard(selectedCard.value.id)

		await strigaStore.loadWallet(true)

		closeModal()
	} catch (e) {
		logger.error(e)
	} finally {
		emits('update-cards')
		closeModalConfirmSelectStatusFreeze()
		isLoading.value = false
	}
}

const onUnfreezeCard = async () => {
	isLoading.value = true

	try {
		if (!selectedCard.value) return

		await unblockCard(selectedCard.value.id)

		await strigaStore.loadWallet(true)

		closeModal()
	} catch (e) {
		logger.error(e)
	} finally {
		emits('update-cards')
		closeModalConfirmSelectStatusActive()
		isLoading.value = false
	}
}

const onCloseVirtualCard = async () => {
	isLoading.value = true

	try {
		if (!selectedCard.value) return

		await closeVirtualCard(selectedCard.value.id)

		await strigaStore.loadWallet(true)

		closeModal()
	} catch (e) {
		logger.error(e)
	} finally {
		emits('update-cards')
		closeModalConfirmSelectStatusClose()
		isLoading.value = false
	}
}

const assignAccountToCard = async () => {
	isLoading.value = true

	try {
		if (!selectedCard.value) return
		if (!selectedAccount.value) return

		await linkAccountToCard({
			accountId: selectedAccount.value.accountId,
			cardId: selectedCard.value.id,
		})
		await strigaStore.loadWallet(true)
		Toasts.invokeSuccessToast({ message: t('updateLinkedModal.confirm.successToast') + ' ' + selectedAccount.value.currency })
	} catch (e) {
		Toasts.invokeErrorToast({ message: t('updateLinkedModal.confirm.errorToast') })
		logger.error(e)
	} finally {
		emits('update-cards')
		closeModalConfirmSelectAccount()

		isLoading.value = false
	}
}

function invokeTour() {
	nextTick(() => {
		if (!switcherEl.value) return

		const driverObj = driver()

		const onDeselected = () => {
			if (driverObj) driverObj.destroy()

			SwitcherCardLinked.value = true
		}

		App.addListener('backButton', () => {
			onDeselected()
		})

		switcherEl.value.addEventListener('click', onDeselected)

		driverObj.highlight({
			element: switcherEl.value,
			onDeselected,
			popover: {
				side: 'bottom',
				description: t('updateLinkedModal.confirm.popUp'),
				onPopoverRender: (popover) => {
					const infoIconDiv = document.createElement('div')
					infoIconDiv.className = 'icon-info'
					infoIconDiv.setAttribute('style', 'color:#66526E ')

					popover.wrapper.addEventListener('click', onDeselected)

					popover.wrapper.prepend(infoIconDiv)
				},
			},
		})
	})
}

watch(
	() => selectedCard.value,
	() => {
		if (selectedCard.value?.linkedAccountId) stateForm.value.accountId = selectedCard.value?.linkedAccountId
	},
	{
		immediate: true,
	}
)

watch(
	() => isModalOpen.value,
	() => {
		if (isModalOpen.value && !SwitcherCardLinked.value) setTimeout(invokeTour, 1000)
	}
)
</script>

<template>
	<div>
		<FullScreenLoader v-model="isLoading" />
		<modal-with-header
			:key="selectedCard?.linkedAccountId || '' + selectedCard?.id"
			:is-modal-opened="isModalOpen"
			@close-modal="closeModal">
			<template #header>
				<h6 class="semi-bold">{{ $t('popUpStatus.header') }}</h6>
			</template>
			<template #content>
				<article class="update-card-status" v-if="!isConfirmOperationStepEnabled">
					<template v-if="selectedCard.status === CardStatus.ACTIVE">
						<span class="update-card-status--title">{{ $t('modalCardStatus.subtitleLinked') }}</span>
						<span ref="switcherEl">
							<Vueform sync v-model="stateForm" size="md" :display-errors="false" ref="form$">
								<SelectElement
									@click="openModalSelectAccount"
									class="update-card-status--select"
									name="accountId"
									placeholder="Select account"
									:default="selectedCard.linkedAccountId || ''"
									:floating="false"
									:search="true"
									:disabled="true"
									:items="accountOptions"
									:clearable="false" />
							</Vueform>
						</span>
					</template>

					<span class="update-card-status--title">{{ $t('modalCardStatus.subtitleStatus') }}</span>
					<div class="switcher">
						<div class="switcher-background" :style="activeStyle"></div>
						<button
							v-for="option in options"
							:key="option.key"
							:class="{ active: currentType === option.key }"
							@click="choseOptions(option)">
							{{ option.title }}
						</button>
					</div>
					<span class="update-card-status--description">{{ $t('modalCardStatus.description') }}</span>
					<div class="container--text" v-if="selectedCard.cardType === CardType.PHYSICAL">
						<span class="container--text__stolen">
							{{ $t('modalCardStatus.stolen') }}
							<span @click="openModalConfirmSelectStatusStolen" class="container--text__stolen container--text__stolen__link">
								{{ $t('modalCardStatus.stolenLink') }}
							</span>
						</span>
					</div>
				</article>
			</template>
		</modal-with-header>

		<modal-with-header :is-modal-opened="isOpenSelectAccountModal" @close-modal="closeModalSelectAccount">
			<template #header>
				<h6 class="semi-bold">{{ $t('updateLinkedModal.title') }}</h6>
			</template>

			<template #content>
				<div class="modal__items">
					<div class="item" v-for="account in accounts" :key="account.accountId">
						<div class="item__left">
							<div class="item__left__icon">
								<img class="item__left__icon__img" :src="resolveImageUrl(`currency/${account.currency}.svg`)" />
							</div>
							<div class="item__left__text">
								<p class="item__left__text__title">{{ allOptionsSelect[account.currency]?.title }}</p>
								<p class="item__left__text__subtitle">{{ allOptionsSelect[account.currency]?.subtitle }}</p>
							</div>
						</div>
						<p
							v-if="account?.linkedCardId === 'UNLINKED'"
							@click="openModalConfirmSelectAccount(account)"
							class="item__right-text">
							{{ $t('updateLinkedModal.select') }}
						</p>
						<p v-else class="item__right-text--linked">{{ $t('updateLinkedModal.linked') }}</p>
					</div>
				</div>
			</template>
		</modal-with-header>

		<modal-with-header :is-modal-opened="isOpenConfirmSelectAccountModal" @close-modal="closeModalConfirmSelectAccount">
			<template #header>
				<h6 class="semi-bold">{{ $t('updateLinkedModal.confirm.title') }}</h6>
			</template>

			<template #content>
				<div class="modal__confirm">
					<p class="modal__confirm__item">
						{{ $t('updateLinkedModal.confirm.subtitle') }}
						<span class="modal__confirm__item modal__confirm__item__bold"
							>{{ $t('updateLinkedModal.confirm.subtitle1') }} {{ allOptionsSelect[selectedAccount?.currency]?.title }} ({{
								allOptionsSelect[selectedAccount?.currency]?.subtitle
							}})?</span
						>
						{{ $t('updateLinkedModal.confirm.subtitle2') }}
					</p>
					<div class="modal__buttons">
						<secondary-button @click="closeModalConfirmSelectAccount" style="font-size: 14px !important">
							{{ $t('updateLinkedModal.confirm.button1') }}
						</secondary-button>

						<primary-button @click="assignAccountToCard" style="font-size: 14px !important">
							{{ $t('updateLinkedModal.confirm.button2') }}{{ allOptionsSelect[selectedAccount?.currency]?.subtitle }}
						</primary-button>
					</div>
				</div>
			</template>
		</modal-with-header>

		<modal-with-header :is-modal-opened="isOpenConfirmSelectStatusFreezeModal" @close-modal="closeModalConfirmSelectStatusFreeze">
			<template #header>
				<h6 class="semi-bold">{{ $t('popUpStatus.header') }}</h6>
			</template>

			<template #content>
				<div class="modal__confirm">
					<p class="modal__confirm__item">
						{{ $t('updateLinkedModal.confirm.subtitle') }}
						<span class="modal__confirm__item modal__confirm__item__bold"
							>{{ selectedNextStatus }} {{ $t('updateStatusModal.confirm.subtitle1') }}
						</span>
						{{ $t('updateStatusModal.confirm.subtitleUnfreeze') }}
					</p>
					<div class="modal__buttons">
						<secondary-button @click="closeModalConfirmSelectStatusFreeze" class="h7">{{
							$t('updateStatusModal.confirm.button1')
						}}</secondary-button>
						<primary-button @click="onFreezeCard" class="h7">
							{{ $t('updateStatusModal.confirm.button2') }} {{ selectedNextStatus }}
						</primary-button>
					</div>
				</div>
			</template>
		</modal-with-header>

		<modal-with-header :is-modal-opened="isOpenConfirmSelectStatusStolenModal" @close-modal="closeModalConfirmSelectStatusStolen">
			<template #header>
				<h6 class="semi-bold">{{ $t('popUpStatus.header') }}</h6>
			</template>

			<template #content>
				<div class="modal__confirm">
					<p class="modal__confirm__item">
						{{ $t('updateStatusModal.stolen.subtitle') }}
						<span class="modal__confirm__item modal__confirm__item__bold">
							{{ $t('updateStatusModal.stolen.subtitle1') }}
						</span>
					</p>
					<div class="modal__buttons">
						<secondary-button @click="closeModalConfirmSelectStatusStolen" class="h7">{{
							$t('updateStatusModal.confirm.button1')
						}}</secondary-button>
						<primary-button @click="reportStolenCard" class="h7"
							>{{ $t('updateStatusModal.stolen.button2') }} {{ selectedNextStatus }}</primary-button
						>
					</div>
				</div>
			</template>
		</modal-with-header>

		<modal-with-header :is-modal-opened="isOpenConfirmSelectStatusCloseModal" @close-modal="closeModalConfirmSelectStatusClose">
			<template #header>
				<h6 class="semi-bold">{{ $t('popUpStatus.header') }}</h6>
			</template>

			<template #content>
				<div class="modal__confirm">
					<p class="modal__confirm__item">
						{{ $t('updateStatusModal.blocked.subtitle') }}
						<span class="modal__confirm__item modal__confirm__item__bold">
							{{ $t('updateStatusModal.stolen.subtitle1') }}
						</span>
					</p>
					<div class="modal__buttons">
						<secondary-button @click="closeModalConfirmSelectStatusClose" class="h7">{{
							$t('updateStatusModal.confirm.button1')
						}}</secondary-button>
						<primary-button @click="onCloseVirtualCard" class="h7"
							>{{ $t('updateStatusModal.stolen.button2') }}
						</primary-button>
					</div>
				</div>
			</template>
		</modal-with-header>

		<modal-with-header :is-modal-opened="isOpenConfirmSelectStatusActiveModal" @close-modal="closeModalConfirmSelectStatusActive">
			<template #header>
				<h6 class="semi-bold">{{ $t('popUpStatus.header') }}</h6>
			</template>

			<template #content>
				<div class="modal__confirm">
					<p class="modal__confirm__item">
						{{ $t('updateStatusModal.active.subtitle') }}
						<span class="modal__confirm__item modal__confirm__item__bold">
							{{ $t('updateStatusModal.active.subtitle1') }}
						</span>
						{{ $t('updateStatusModal.active.subtitle2') }}
					</p>
					<div class="modal__buttons">
						<secondary-button @click="closeModalConfirmSelectStatusActive" class="h7">{{
							$t('updateStatusModal.confirm.button1')
						}}</secondary-button>
						<primary-button @click="onUnfreezeCard" class="h7">{{ $t('updateStatusModal.active.button2') }} </primary-button>
					</div>
				</div>
			</template>
		</modal-with-header>
	</div>
</template>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.confirm-card-status
  @include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.confirm-card-status
>>>>>>> develop
  flex-direction: column
  text-align: center
  padding: 24px
  gap: 32px
  @include mixins.flex-center

  &__buttons
    padding: 0 8px
    display: grid
    grid-template-columns: 1fr 1fr
    width: 100%
    gap: 16px

.tab-switcher
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  gap: 8px
  border: 1px solid variables.$grey-2
  border-radius: 8px
  padding: 4px
  @include mixins.flex-center

  &__item
    padding: 12px 16px
    border-radius: 6px
    border: 1px solid transparent

    &.active
      background: linear-gradient(180deg, #8A22D1 0%, #591198 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box

.update-card-status
  display: flex
  align-items: flex-start
  justify-content: center
  flex-direction: column
  gap: 8px
  //width: 100%
  //padding-left: 24px
  //padding-right: 24px
  &--title
    padding-top : 24px
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    color: rgba(240, 236, 236, 1)
    @include mixins.h7
    @include mixins.semi-bold
  &--description
<<<<<<< HEAD
    @include mixins.h8
    @include mixins.regular
=======
>>>>>>> develop
    line-height: normal
    color: rgba(240, 236, 236, 1)
    padding-bottom: 16px
    @include mixins.h8
    @include mixins.regular

  //padding: 24px
  &--select
    min-width: 285px
    background-color: rgba(0, 133, 255, 0.17)
vf-element-error
  background-color: transparent !important

.switcher
  display: flex
  position: relative
  background-color: rgba(0, 133, 255, 0.17)
  border-radius: 8px
  padding: 2px
  border: 1px solid variables.$grey-2
  min-width: 285px
  width: 100%

.switcher-background
  position: absolute
  top: 0
  bottom: 0
  left: 0
  //background-color: rgba(243, 172, 255, 0.9)
  border-radius: 8px
  transition: all 0.3s ease
  z-index: 0

button
  position: relative
  flex: 1
  border: none
  background: none
  cursor: pointer
  border-radius: 6px
  z-index: 1
  transition: color 0.3s
  color: rgba(240, 236, 236, 1)
<<<<<<< HEAD
  @include mixins.p
  @include mixins.extra-bold
=======
>>>>>>> develop
  line-height: 160% !important
  white-space: normal
  padding: 10px 24px
  @include mixins.p
  @include mixins.extra-bold

  &.active
    //color: var(--cvv, #1E1438)
    background: linear-gradient(180deg, #B030FF -77.4%, #2B0062 195.58%) border-box
    border-radius: 6px
    border: 1px solid #610582

.container--text
  display: flex
  justify-content: center
  align-items: center
  width: 100%
  padding-top: 24px
  padding-bottom: 40px
  &__stolen
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    color: #FC9F33
    @include mixins.h7
    @include mixins.semi-bold
    &__link
      text-decoration-line: underline

.modal
  &__items
    display: flex
    flex-direction: column
    width: 100%

.item
  margin-right: 39px
  margin-left: 30px
  display: flex
  justify-content: space-between
  align-items: center
  padding-bottom: 16px
  &:first-child
    padding-top: 30px
  &:last-child
    padding-bottom: 24px
  &__right-text
    color: rgba(0, 133, 255, 1)
<<<<<<< HEAD
    @include mixins.h8
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    @include mixins.h8
    @include mixins.semi-bold
    &--linked
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      color: rgba(240, 236, 236, 0.2)
      @include mixins.h8
      @include mixins.semi-bold


  &__left
    display: flex
    align-items: center
    gap: 12px

    &__text
      display: flex
      flex-direction: column
      gap: 1px

      &__title
<<<<<<< HEAD
        @include mixins.h8
        @include mixins.extra-bold
=======
>>>>>>> develop
        line-height: 160%
        color: #F0ECEC
        @include mixins.h8
        @include mixins.extra-bold

      &__subtitle
<<<<<<< HEAD
        @include mixins.h8
        @include mixins.regular
=======
>>>>>>> develop
        line-height: 160%
        color: #C9C9C9
        @include mixins.h8
        @include mixins.regular
    &__icon
      display: flex
      justify-content: center
      align-items: center
      width: 30px
      height: 30px
      border-radius: 50%
      background-color: rgba(0, 133, 255, 0.17)
      border: 0.5px solid rgba(243, 172, 255, 0.14)
      &__img
        width: 16px
        height: 16px

.modal__confirm
  display: flex
  flex-direction: column
  justify-content: center
  align-items: center
  text-align: center
  padding: 24px
  gap: 30px
  //flex-direction: row
  &__item
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.regular
=======
>>>>>>> develop
    line-height: normal
    @include mixins.h7
    @include mixins.regular
    &__bold
      @include mixins.extra-bold

.modal__buttons
  display: flex
  gap: 16px
  width: 100%
  flex-direction: row
</style>
