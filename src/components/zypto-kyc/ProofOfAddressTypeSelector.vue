<template>
	<section class="kyc-flow__content">
		<blue-card-button
			@click="selectDocumentType(AddressDocumentType.CreditCardStatement)"
			title="kyc.proofOfAddress.method.creditCard.title"
			content="kyc.proofOfAddress.method.creditCard.content"
			icon="icon-card-statement" />
		<blue-card-button
			@click="selectDocumentType(AddressDocumentType.BankStatement)"
			title="kyc.proofOfAddress.method.bankStatement.title"
			content="kyc.proofOfAddress.method.bankStatement.content"
			icon="icon-bank-statement" />
		<blue-card-button
			@click="selectDocumentType(AddressDocumentType.UtilityBill)"
			title="kyc.proofOfAddress.method.utilityBill.title"
			content="kyc.proofOfAddress.method.utilityBill.content"
			icon="icon-utility-bill" />
		<blue-card-button
			@click="selectDocumentType(AddressDocumentType.BankLetter)"
			title="kyc.proofOfAddress.method.bankLetter.title"
			content="kyc.proofOfAddress.method.bankLetter.content"
			icon="icon-bank-letter" />
			<div>
					<base-card>
                    <div  class=" info">
						<span class="icon-info icon"></span>
						{{ $t('kyc.proofOfAddress.docselectorwarning') }}
                    </div>
					</base-card>
                     
				</div>
	</section>
</template>

<script setup lang="ts">
import BlueCardButton from '@/components/buttons/BlueCardButton.vue'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import { AddressDocumentType } from '@/models/zypto/KycAddress'
import BaseCard from '@/components/cards/BaseCard.vue'    

const kyc = useZyptoKyc()
const emit = defineEmits(['nextStep'])

function selectDocumentType(docType: AddressDocumentType) {
	kyc.address.addressTypeId = docType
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
