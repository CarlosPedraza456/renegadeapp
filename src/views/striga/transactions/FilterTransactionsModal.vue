<template>
	<div v-if="isOpen" class="modal-overlay" @click.self="close">
		<FullScreenLoader v-model="isLoading" />
		<div class="modal">
			<button class="modal__close" @click="close">×</button>
			<p class="modal__title">{{ $t('transactions.filterDateTransactions.title') }}</p>

			<form-kit ref="form$" type="form" @submit="applyFilter">
				<FormKit
					:key="rangeDates"
					:maxDate="new Date()"
					:placeholder="placeholderDate"
					:label="$t('financialDashboard.reportModal.content.dateRange')"
					name="range"
					type="datePicker"
					:value="rangeDates"
					validation="required" />
			</form-kit>

			<div class="modal__filter-container">
				<div
					v-for="option in options"
					:key="option.value"
					:class="['modal__filter-option', { active: selected === option.value }]"
					@click="selectOption(option.value)">
					{{ $t(option.labelKey) }}
				</div>
			</div>
			<primary-button :disabled="!isValid" class="button" @click="applyFilter"
				>{{ $t('transactions.filterDateTransactions.applyFilter') }}
			</primary-button>
			<span @click="clearFilter" :class="['modal__link__disabled', { modal__link__active: isApplyFilter?.length }]">{{
				$t('transactions.filterDateTransactions.clearFilter')
			}}</span>
		</div>
	</div>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, ref } from 'vue'
import moment from 'moment'
import { watch } from 'vue'

import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'
import { Toasts } from '@/composables/Toasts'

const props = defineProps({
	isOpen: {
		type: Boolean,
		required: true,
	},
})

const { t } = useI18n()
const form$ = ref<any>()

const rangeDates = ref<Array<string> | null>(null)

const isLoading = ref<boolean>(false)

const isValid = computed(() => form$.value?.node?.context?.state?.valid)

const placeholderDate = computed(() => {
	return t('financialDashboard.reportModal.placeholderTextForDate')
})

const close = () => {
	emits('close')
}

const emits = defineEmits(['close', 'update:rangeDates'])

enum DateRange {
	TODAY = 'today',
	YESTERDAY = 'yesterday',
	THIS_MONTH = 'this-month',
	PAST_3_MONTHS = 'past-3-months',
}

const options = [
	{ labelKey: 'transactions.filterDateTransactions.today', value: DateRange.TODAY },
	{ labelKey: 'transactions.filterDateTransactions.yesterday', value: DateRange.YESTERDAY },
	{ labelKey: 'transactions.filterDateTransactions.thisMonth', value: DateRange.THIS_MONTH },
	{ labelKey: 'transactions.filterDateTransactions.pastMonths', value: DateRange.PAST_3_MONTHS },
]

const selected = ref<DateRange | null>(null)

function selectOption(value) {
	if (selected.value === value) {
		selected.value = null
		rangeDates.value = []
		//emits('update:rangeDates', null)
		return
	}

	selected.value = value

	let range

	switch (value) {
		case DateRange.TODAY:
			range = [moment().startOf('day').toDate(), moment().endOf('day').toDate(), true]
			break
		case DateRange.YESTERDAY:
			range = [moment().subtract(1, 'day').startOf('day').toDate(), moment().subtract(1, 'day').endOf('day').toDate(), true]
			break
		case DateRange.THIS_MONTH:
			range = [
				moment().startOf('month').toDate(),
				moment().endOf('month').toDate() > new Date() ? new Date() : moment().endOf('month').toDate(),
				true,
			]
			break
		case DateRange.PAST_3_MONTHS:
			range = [moment().subtract(3, 'months').startOf('month').toDate(), moment().endOf('month').toDate(), true]
			break
		default:
			range = null
	}

	if (range && range[1] > new Date()) range[1] = new Date()

	rangeDates.value = [...range]
}

const isApplyFilter = ref<[Date, Date] | null>(null)
const isApplySelected = ref<DateRange | null>(null)

const applyFilter = () => {
	const rawRange = form$.value?.node?.context?.value?.range

	if (!rawRange || rawRange.length < 2) return

	const startOfDay = moment(rawRange[0]).startOf('day').toDate()
	const endOfDay = moment(rawRange[1]).endOf('day').toDate()
	const adjustedRange = [startOfDay, endOfDay, true]

	rangeDates.value = adjustedRange
	isApplyFilter.value = adjustedRange
	isApplySelected.value = selected.value

	emits('update:rangeDates', adjustedRange)

	Toasts.invokeSuccessToast({ message: t('transactions.filterDateTransactions.toastFilterSuccess') })

	//rangeDates.value = []
}

const clearFilter = async () => {
	selected.value = null

	rangeDates.value = []

	isApplyFilter.value = null

	isApplySelected.value = null

	emits('update:rangeDates', null)
}

watch(
	() => form$.value?.node?.context?.value,
	() => {
		const length = form$.value?.node?.context?.value?.range?.length

		if (length !== 3) selected.value = null
	},
	{
		immediate: true,
		deep: true,
	}
)

watch(
	() => props.isOpen,
	() => {
		rangeDates.value = isApplyFilter.value
		selected.value = isApplySelected.value
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.modal-overlay
  position: fixed
  top: 0
  left: 0
  width: 100vw
  height: 100vh
  background: rgba(0, 0, 0, 0.8)
  display: flex
  align-items: center
  justify-content: center
  z-index: 111000

.data__container
  width: 100%

:deep(input.cur-year)
  font-weight: 700 !important

:deep(.flatpickr-calendar.rightMost)
  left: -21px !important
  right: unset !important

:deep(.flatpickr-calendar.static)
  left: -21px !important
  right: unset !important

:deep(.flatpickr-current-month)
  font-size: 105%

:deep(.flatpickr-monthDropdown-months)
  font-weight: 700 !important

:deep(.flatpickr-weekday)
  font-weight: 500
  font-size: 100%

:deep(.flatpickr-weekdays)
  height: 36px

:deep(.flatpickr-calendar)
  background-color: #1E1438
  border: 1px solid rgba(183, 159, 250, 0.28)

:deep(.vf-input-group:hover:not(.vf-input-group-success):not(.vf-input-group-danger):not(.vf-input-group-focused) .vf-input-field)
  border-color: rgba(183, 159, 250, 0.28) !important

:deep(.vf-input-group.vf-input-group-focused:not(.vf-input-group-success):not(.vf-input-group-danger))
  border-color: rgba(183, 159, 250, 1) !important

//
//:deep(.formkit-label)
//  font-size: 12px  !important
//
:deep(.dp__input)
  //background-color: transparent
  @include mixins.h7

//:deep(.dp__input:hover:not(.dp__input_focus))
//  border: transparent

//:deep(.dp__input_focus)
//  border-color: rgba(183, 159, 250, 1)


:deep(.date-element input)
  width: 100px
  @include mixins.h8

:deep(.vf-input-field)
<<<<<<< HEAD
  @include mixins.h8
  color: #FFF
=======
  color: #FFF
  @include mixins.h8
>>>>>>> develop
  @include mixins.semi-bold

:deep(.inRange)
  background: rgba(0, 133, 255, 0.17) !important
//max-width: none
:deep(.flatpickr-day)
  max-width: none
  --vf-primary: rgba(0, 133, 255, 0) !important

:deep(.startRange)
  background: rgba(0, 133, 255, 0.17) !important
  border-color: rgba(0, 133, 255, 0) !important

:deep(.endRange)
  background: rgba(0, 133, 255, 0.17) !important
  border-color: rgba(0, 133, 255, 0) !important

.modal__filter-option.active
  border: 1px solid #B79FFA


.modal
  border-radius: 8px
  background: #1c103f
  padding: 24px 40px

  width: 90%
  position: relative

  &__filter
    &-container
      padding: 8px 0 24px  0
      display: flex
      flex-direction: column
      gap: 16px
    &-option
      display: flex
      justify-content: center
      border-radius: 8px
      border: 1px solid rgba(183, 159, 250, 0.28)
      padding: 13px 0
<<<<<<< HEAD
      @include mixins.h7
      color: #FFF
      @include mixins.extra-bold
=======
      color: #FFF
>>>>>>> develop
      line-height: normal
      cursor: pointer
      @include mixins.h7
      @include mixins.extra-bold

  &__link
    &__disabled
      display: flex
      justify-content: center
      color: #0085FF
<<<<<<< HEAD
      @include mixins.p
      @include mixins.extra-bold
=======
>>>>>>> develop
      line-height: normal
      margin-top: 16px
      opacity: 0.5
      pointer-events: none
      @include mixins.p
      @include mixins.extra-bold
    &__active
      opacity: 1
      cursor: pointer !important
      pointer-events: auto

  &__dates
    display: flex
    gap: 16px


  &__transactions__title
    width: 100px !important
    text-wrap: nowrap
    margin-top: 24px
    margin-bottom: 8px
    @include mixins.h7

  &__title
<<<<<<< HEAD
    @include mixins.p
    @include mixins.extra-bold
=======
>>>>>>> develop
    color: #F0ECEC
    display: flex
    justify-content: center
    align-items: center
    line-height: normal
    margin-bottom: 16px
    @include mixins.p
    @include mixins.extra-bold

  &__subtitle
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    color: #F0ECEC
    margin-bottom: 12px
    @include mixins.h7
    @include mixins.semi-bold

    &__from
<<<<<<< HEAD
      @include mixins.h8
      font-size: 10px !important
      @include mixins.semi-bold
=======
      font-size: 10px !important
>>>>>>> develop
      color: #F0ECEC
      line-height: normal
      margin-bottom: 2px
      @include mixins.h8
      @include mixins.semi-bold

.modal__close
<<<<<<< HEAD
  @include mixins.p
  @include mixins.extra-bold
=======
>>>>>>> develop
  position: absolute
  top: 16px
  left: 16px
  border: none
  font-size: 1.5rem
  cursor: pointer
  @include mixins.p
  @include mixins.extra-bold



@include mixins.medium-huge
  .modal
    max-width: 546px
    right: 100px

  ion-modal
    --max-width: 546px
</style>
