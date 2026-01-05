<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { getModelLabel } from '$lib/models';

  let messages: Array<{ text: string; isRight: boolean }> = [
    { text: "Mensagem 1", isRight: false },
    { text: "Mensagem 2", isRight: true },
  ]

  $: model1Value = $page.url.searchParams.get('model1') || null
  $: model2Value = $page.url.searchParams.get('model2') || null
  $: theme = $page.url.searchParams.get('theme') || null

  $: model1Label = getModelLabel(model1Value)
  $: model2Label = getModelLabel(model2Value)

  $: if (browser && (!model1Value || !model2Value || !theme)) {
    goto('/')
  }

  function goBack() {
    goto('/');
  }
</script>

<main class="relative h-dvh w-full max-w-3xl mx-auto flex flex-col items-center justify-start gap-6 px-4 py-8">
  <h1 class="font-bold text-4xl">
    Debate de IA
  </h1>

  <button
    class="absolute left-4 top-9 p-1.5 hover:bg-zinc-800 rounded-2xl transition-colors cursor-pointer"
    on:click={goBack}
    title="Voltar"
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M15 19l-7-7 7-7" />
    </svg>
  </button>

  {#if model1Label && model2Label && theme}
    <span class="text-lg text-center"><span class="text-zinc-400 font-semibold">{model1Label}</span> e <span class="text-zinc-400 font-semibold">{model2Label}</span> debatem sobre "{theme}"</span>

    <section class="w-full h-full p-3 rounded-xl bg-zinc-900 border border-zinc-700 flex flex-col justify-end">
      {#each messages as message}
        {#if message.isRight}
          <div class="w-fit max-w-1/2 bg-blue-400 text-base px-2.5 py-1.5 rounded-lg rounded-br-none ml-auto break-all">
            {message.text}
          </div>
        {:else}
          <div class="w-fit max-w-1/2 bg-green-600 text-base px-2.5 py-1.5 rounded-lg rounded-tl-none break-all">
            {message.text}
          </div>
        {/if}
      {/each}
    </section>
  {/if}
</main>
