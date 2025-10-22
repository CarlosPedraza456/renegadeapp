<template>
	<section class="kyc-flow__content">
		<blue-card-button
			@click="selectDocumentType(IdType.NationalId)"
			title="kyc.docType.2.title"
			content="kyc.docType.2.content"
			icon="icon-id-card" />
		<blue-card-button
			@click="selectDocumentType(IdType.DriverLicense)"
			title="kyc.docType.1.title"
			content="kyc.docType.1.content"
			icon="icon-driver-license" />
		<blue-card-button
			@click="selectDocumentType(IdType.Passport)"
			title="kyc.docType.0.title"
			content="kyc.docType.0.content"
			icon="icon-passport" />
		<div>
			<base-card>
				<div class="info">
					<span class="icon-info icon"></span>
					{{ $t('kyc.docType.warning') }}
				</div>
			</base-card>
		</div>
	</section>
</template>

<script setup lang="ts">
import { IdType } from '@/models/zypto/KycIdDocument'
import BlueCardButton from '@/components/buttons/BlueCardButton.vue'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import BaseCard from '@/components/cards/BaseCard.vue'

const kyc = useZyptoKyc()
const emit = defineEmits(['nextStep'])

function selectDocumentType(docType: IdType) {
	kyc.documentId.idType = docType
	emit('nextStep')
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.info
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    font-weight: 500
    font-size: 12px
    gap: 8px
    color: variables.$orange-renegade
    line-height: 16.2px
    @include mixins.flex-center
.icon
    color: variables.$orange-renegade
</style>
