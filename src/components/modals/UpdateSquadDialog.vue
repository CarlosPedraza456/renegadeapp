<template>
	<BaseModal :is-modal-opened="isOpenUpdateSquadDialog" :show-close-btn="!disabledDialog" @close-modal="close()">
		<div class="upgrade-squad">
			<div v-if="disabledDialog || isLoading" class="upgrade-squad__disabled"></div>

			<img class="upgrade-squad__rocket" :src="resolveImageUrl('rocket.svg')" />

			<h3 class="upgrade-squad__title">{{ $t('upgradeSquad.title') }}</h3>

			<p class="upgrade-squad__subtitle">{{ $t('upgradeSquad.subtitle') }}</p>

			<div class="upgrade-squad__squad-types">
				<div
					class="upgrade-squad__squad-types__item"
					:class="{
						'upgrade-squad__squad-types__item_active': item.id === selectedSuadType,
					}"
					v-for="item in squadDescriptions"
					:key="item.id"
					@click="selectSquad(item)">
					<div
						v-if="item.chip && item.id !== user?.squadType"
						class="upgrade-squad__squad-types__item_chip"
						:style="{ background: '#0085FF' }">
						{{ item.chip }}
					</div>
					<div
						v-if="item.id === user?.squadType"
						class="upgrade-squad__squad-types__item_chip"
						:style="{ background: '#50405A' }">
						{{ $t('upgradeSquad.currentTier') }}
					</div>

					<h4
						class="upgrade-squad__squad-types__item_title"
						:class="{
							active: item.id === selectedSuadType,
						}">
						{{ item.name }}
					</h4>

					<p
						class="upgrade-squad__squad-types__item_price"
						:class="{
							active: item.id === selectedSuadType,
						}">
						{{ item.price }}
					</p>
					<p
						class="upgrade-squad__squad-types__item_period"
						:class="{
							active: item.id === selectedSuadType,
						}">
						{{ item.period }}
					</p>
					<p
						class="upgrade-squad__squad-types__item_description"
						:class="{
							active: item.id === selectedSuadType,
						}">
						{{ item.description }}
					</p>
				</div>
			</div>

			<transition name="transactions" mode="out-in">
				<div class="upgrade-squad__details" :class="{ 'upgrade-squad__details_disabled': disabledDialog }" :key="selectedSuadType">
					<div class="upgrade-squad__details__item" v-for="item in activeDetails" :key="item.title">
						<img class="upgrade-squad__details__item_icon" :src="resolveImageUrl(`${item.icon}.svg`)" />

						<div class="upgrade-squad__details__item_details">
							<p class="upgrade-squad__details__item_title">{{ item.title }}</p>
							<p class="upgrade-squad__details__item_description">{{ item.description }}</p>
						</div>
					</div>
				</div>
			</transition>

			<primary-button @click="startSubscription" :loading="isLoading" :disabled="disabledDialog">
				{{
					$t('upgradeSquad.become', {
						type: selectedSuadType,
					})
				}}
			</primary-button>

			<div class="upgrade-squad__close_wrapper">
				<p class="upgrade-squad__close" @click="close()">
					{{ $t('upgradeSquad.closePopup') }}
				</p>
			</div>
		</div>
	</BaseModal>
</template>
<script setup lang="ts">
import BaseModal from '@/components/modals/BaseModal.vue'
import { useUpdateSquadStore } from '@/stores/update-squad.store'
import { storeToRefs } from 'pinia'
import { resolveImageUrl } from '@/composables/imageUtils'
import { computed, ref, watch } from 'vue'
import { SquadType, SubscriptionStatus } from '@/models/commons/User'
import { useUserStore } from '@/stores/user.store'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { SubscriptionNowPaymentsGateway } from '@/api/subscription/subscription.now-payments.gateway'
import { useI18n } from 'vue-i18n'

interface ISquadDetails {
	icon: string
	title: string
	description: string
}

interface ISquadDescription {
	id: SquadType
	name: string
	price: string
	description: string
	period: string
	chip?: string

	details: ISquadDetails[]
}

const selectedSuadType = ref<SquadType>(SquadType.VOYAGER)
const disabledDialog = ref(false)
const isLoading = ref(false)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const { t } = useI18n()

const updateSquadStore = useUpdateSquadStore()
const { isOpenUpdateSquadDialog } = storeToRefs(updateSquadStore)

const squadDescriptions = computed<ISquadDescription[]>(() => [
	{
		id: SquadType.PIONEER,
		name: t('upgradeSquad.squadTypes.pioneer.name'),
		price: t('upgradeSquad.squadTypes.pioneer.price'),
		period: t('upgradeSquad.squadTypes.pioneer.period'),
		description: t('upgradeSquad.squadTypes.pioneer.description'),
		details: [
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.pioneer.details.benefit1.title'),
				description: t('upgradeSquad.squadTypes.pioneer.details.benefit1.description'),
			},
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.pioneer.details.benefit2.title'),
				description: t('upgradeSquad.squadTypes.pioneer.details.benefit2.description'),
			},
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.pioneer.details.benefit3.title'),
				description: t('upgradeSquad.squadTypes.pioneer.details.benefit3.description'),
			},
		],
	},
	{
		id: SquadType.VOYAGER,
		name: t('upgradeSquad.squadTypes.voyager.name'),
		price: t('upgradeSquad.squadTypes.voyager.price'),
		period: t('upgradeSquad.squadTypes.voyager.period'),
		description: t('upgradeSquad.squadTypes.voyager.description'),
		chip: t('upgradeSquad.squadTypes.voyager.chip'),
		details: [
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.voyager.details.benefit1.title'),
				description: t('upgradeSquad.squadTypes.voyager.details.benefit1.description'),
			},
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.voyager.details.benefit2.title'),
				description: t('upgradeSquad.squadTypes.voyager.details.benefit2.description'),
			},
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.voyager.details.benefit3.title'),
				description: t('upgradeSquad.squadTypes.voyager.details.benefit3.description'),
			},
		],
	},
	{
		id: SquadType.VANGUARD,
		name: t('upgradeSquad.squadTypes.vanguard.name'),
		price: t('upgradeSquad.squadTypes.vanguard.price'),
		period: t('upgradeSquad.squadTypes.vanguard.period'),
		description: t('upgradeSquad.squadTypes.vanguard.description'),
		details: [
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.vanguard.details.benefit1.title'),
				description: t('upgradeSquad.squadTypes.vanguard.details.benefit1.description'),
			},
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.vanguard.details.benefit2.title'),
				description: t('upgradeSquad.squadTypes.vanguard.details.benefit2.description'),
			},
			{
				icon: 'arm-benefit',
				title: t('upgradeSquad.squadTypes.vanguard.details.benefit3.title'),
				description: t('upgradeSquad.squadTypes.vanguard.details.benefit3.description'),
			},
		],
	},
])

const activeDetails = computed<ISquadDetails[]>(() => {
	const squadDescription = squadDescriptions.value.find(({ id }) => selectedSuadType.value === id)

	return squadDescription!.details
})

const selectSquad = async (item: ISquadDescription) => {
	selectedSuadType.value = item.id
}

const startSubscription = async () => {
	isLoading.value = true
	try {
		await SubscriptionNowPaymentsGateway.startSubscription(selectedSuadType.value)

		await userStore.fetchUser()
	} catch {
		/* empty */
	} finally {
		isLoading.value = false

		updateSquadStore.close()
	}
}

const close = () => {
	if (isLoading.value) return

	updateSquadStore.close()
}

watch(
	() => isOpenUpdateSquadDialog.value,
	() => {
		if (!isOpenUpdateSquadDialog.value) return

		if (user.value?.squadType && ![SquadType.EXPLORER].includes(user.value.squadType)) disabledDialog.value = true

		if (user.value?.subscriptionType === SubscriptionStatus.PENDING_TO_PAY) disabledDialog.value = true

		if (user.value?.squadType === SquadType.VOYAGER) selectedSuadType.value = SquadType.VANGUARD
	},
	{
		immediate: true,
	}
)
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.upgrade-squad
	display: flex
	flex-direction: column
	align-items: center
	width: 100%
	margin-top: 55px
	padding-right: 12px
	padding-left: 12px
	position: relative

	&__disabled
		position: absolute
		top: 0
		left: 0
		right: 0
		bottom: 0
		width: 100%
		height: 100%
		background-color: rgba(0, 0, 0, 0.3)
		z-index: 4444

	&__close
		color: #FC9F33
<<<<<<< HEAD
		@include mixins.extra-bold
		@include mixins.p
=======
>>>>>>> develop
		text-align: center
		width: 150px
		position: absolute
		top: 0
		z-index: 5555
		@include mixins.extra-bold
		@include mixins.p


		&_wrapper
			position: relative
			width: 150px
			margin-top: 32px
			margin-bottom: 11px
			height: 25px

	&__rocket
		width: 101.215px
		height: 102.001px

	&__title
		margin-top: 32px
<<<<<<< HEAD
		@include mixins.p
		text-align: center
		white-space: nowrap
		@include mixins.semi-bold
=======
		text-align: center
		white-space: nowrap
>>>>>>> develop
		color: #FC9F33
		@include mixins.p
		@include mixins.semi-bold

	&__subtitle
		margin-top: 8px
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		color: #C9C9C9
		@include mixins.h7


	&__details
		margin-top: 24px
		margin-bottom: 48px
		border-radius: 10px
		border: 1px solid rgba(183, 159, 250, 0.20)
		background: rgba(0, 133, 255, 0.17)
		width: 100%
		padding: 16px
		display: flex
		flex-direction: column
		gap: 24px

		&__item
			display: flex
			gap: 7px

			&_icon
				width: 24px
				height: 28px


			&_details
				display: flex
				flex-direction: column
				gap: 4px

			&_title
<<<<<<< HEAD
				@include mixins.extra-bold
				@include mixins.h7
=======
>>>>>>> develop
				color: #F0ECEC
				@include mixins.extra-bold
				@include mixins.h7

			&_description
<<<<<<< HEAD
				@include mixins.regular
				@include mixins.h8
=======
>>>>>>> develop
				color: #C9C9C9
				@include mixins.regular
				@include mixins.h8


	&__squad-types
		display: flex
		gap: 8px
		justify-content: space-between
		align-items: center
		width: 100%
		margin-top: 34px

		&__item
			max-width: 125px
			height: 105px
			flex: 1
			display: flex
			flex-direction: column
			align-items: center
			justify-content: center
			padding: 11px
			border-radius: 10px
			border: 1px solid rgba(183, 159, 250, 0.20)
			background: rgba(0, 133, 255, 0.17)
			position: relative
			transition: transform 0.3s ease, border-color 0.3s ease

			&_active
				width: 125px
				height: 117px
				border-color: #B79FFA

			&_chip
				position: absolute
				padding: 4px 16px
				display: flex
				justify-content: center
				align-items: center
				height: 22px
				border-radius: 10px
<<<<<<< HEAD
				@include mixins.extra-bold
				@include mixins.h9
=======
>>>>>>> develop
				top: -11px
				left: 50%
				text-wrap: nowrap
				transform: translateX(-50%)
				@include mixins.extra-bold
				@include mixins.h9


			&_title
				margin-bottom: 8px
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.extra-bold
=======
>>>>>>> develop
				color: #F0ECEC
				text-align: center
				@include mixins.h7
				@include mixins.extra-bold

			&_price
				margin-bottom: 5px
<<<<<<< HEAD
				@include mixins.p
				@include mixins.semi-bold
=======
>>>>>>> develop
				color: #F0ECEC
				text-align: center
				@include mixins.p
				@include mixins.semi-bold

			&_period
				margin-bottom: 5px
<<<<<<< HEAD
				@include mixins.h8
				@include mixins.semi-bold
=======
>>>>>>> develop
				color: #FC9F33
				text-align: center
				@include mixins.h8
				@include mixins.semi-bold

			&_description
				text-align: center
<<<<<<< HEAD
				@include mixins.h9
				@include mixins.semi-bold
=======
>>>>>>> develop
				color: #FC9F33
				@include mixins.h9
				@include mixins.semi-bold


@include mixins.medium-huge
	ion-modal
		--width: 820px !important
		--max-width: 820px !important
@include mixins.medium-huge
	:deep(.base-modal)
		padding: 24px 34px 40px !important
@include mixins.medium-huge
	.upgrade-squad
		padding: 0
		margin-top: 0px

		&__title
			margin-top: 24px
			@include mixins.h3

		&__subtitle
			@include mixins.h5

		&__squad-types
			gap: 53px
			height: 251px

			&__item
				flex: none
				max-width: 247px
				width: 200px
				height: 185px
				transition: all 0.3s ease-in-out

				&_title
					@include mixins.h5

					&.active
						margin-bottom: 16px
						@include mixins.h3

				&_price
<<<<<<< HEAD
					@include mixins.h6
=======
>>>>>>> develop
					transition: all 0.3s ease-in-out
					@include mixins.h6
					&.active
						@include mixins.h5

				&_period
<<<<<<< HEAD
					@include mixins.p
=======
>>>>>>> develop
					transition: all 0.3s ease-in-out
					@include mixins.p
					&.active
						@include mixins.h6

				&_description
<<<<<<< HEAD
					@include mixins.h7
=======
>>>>>>> develop
					transition: all 0.3s ease-in-out
					@include mixins.h7
					&.active
						@include mixins.p

				&_active
					width: 247px !important
					height: 251px

		&__disabled
			width: 1200px
			height: 1200px
			transform: translate(-50%, -90px)

		&__details
			width: 548px
			height: 300px
			background-color: transparent
			border-color: transparent

			&__item
				gap: 8px

				&_icon
					width: 56px
					height: 66px

				&_title
					@include mixins.h6


				&_description
					@include mixins.p
</style>
