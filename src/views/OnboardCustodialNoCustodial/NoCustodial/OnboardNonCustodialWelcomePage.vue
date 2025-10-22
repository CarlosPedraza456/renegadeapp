<template>
	<StepWelcome :type="WalletType.NO_CUSTODIAL" />
</template>

<script setup lang="ts">
import StepWelcome from '@/views/OnboardCustodialNoCustodial/StepWelcome.vue'
import { WalletType } from '@/models/wallet-type.enum'
</script>
