<script lang="ts">
	import ErrorPage from '#lib/components/ErrorPage.svelte';
</script>

<!-- Built as 404.html, which Cloudflare Pages shows, with that status, at every address that does not exist. -->
<ErrorPage status={404} />
