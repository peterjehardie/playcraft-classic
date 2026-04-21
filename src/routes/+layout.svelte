<script>
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  let { children } = $props();
</script>

<div class="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8 pb-20 pt-6">
  <Nav />
  {@render children()}
  <Footer />
</div>
