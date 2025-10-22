<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">Profile details</span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout title="Profile details">
			<view-profile-content />
		</settings-page-layout>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import ViewProfileContent from '@/views/viewProfile/viewProfileContent.vue'

const { isDesktop } = useIsDesktop()
</script>
