<template>
	<AssetsBalance :type="WalletType.CUSTODIAL" />
</template>

<script setup lang="ts">
import AssetsBalance from '@/views/OnboardCustodialNoCustodial/AssetsBalance.vue'
import { WalletType } from '@/models/wallet-type.enum'
</script>
