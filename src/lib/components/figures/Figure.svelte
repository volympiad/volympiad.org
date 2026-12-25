<script lang="ts">
	export let number: number;
</script>

<!--
	A picture of a product, made of HTML and set like a figure in a paper. The picture is decoration,
	so assistive technology gets the caption only.
-->
<figure class="my-9">
	<div aria-hidden="true" class="mx-auto max-w-xl select-none">
		<slot />
	</div>
	<figcaption class="mx-auto mt-6 max-w-xl text-balance text-center font-serif">
		<span class="font-bold">Figure {number}.</span>
		<slot name="caption" />
	</figcaption>
</figure>
