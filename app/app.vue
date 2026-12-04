<script setup lang="ts">
const { useFeedback } = useRuntimeConfig().public;
const route = useRoute();

// The drawing page has a full-width toolbar at the bottom.
const showFeedback = computed(
    () => useFeedback && !route.path.includes("/draw/"),
);
</script>

<template>
    <NuxtPwaManifest />
    <UApp>
        <NuxtPage />
        <!-- bottom-left, so it does not cover the floating add buttons on the right -->
        <div v-if="showFeedback" class="fixed bottom-4 left-4 z-200">
            <FeedbackControl inline />
        </div>
    </UApp>
</template>
