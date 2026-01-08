<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { onDestroy } from 'svelte';
  import { getModelLabel } from '$lib/models';

  interface Message {
    text: string;
    isRight: boolean;
    aiNumber: 1 | 2;
    isError?: boolean;
  }

  interface HistoryEntry {
    role: 'user' | 'model';
    parts: Array<{ text: string }>;
  }

  let messages: Message[] = [];
  let isLoading = false;
  let currentTurn: 1 | 2 = 1;
  let cooldownRemaining = 0;
  let cooldownInterval: ReturnType<typeof setInterval> | null = null;
  let autoPlay = false;
  let autoPlayTimeout: ReturnType<typeof setTimeout> | null = null;

  let ai1History: HistoryEntry[] = [];
  let ai2History: HistoryEntry[] = [];

  $: model1Value = $page.url.searchParams.get('model1') || null;
  $: model2Value = $page.url.searchParams.get('model2') || null;
  $: startModelParam = $page.url.searchParams.get('startModel') || 'random_model';
  $: theme = $page.url.searchParams.get('theme') || null;

  $: model1Label = getModelLabel(model1Value);
  $: model2Label = getModelLabel(model2Value);

  $: if (browser && (!model1Value || !model2Value || !theme)) {
    goto('/');
  }

  $: if (browser && messages.length === 0 && startModelParam) {
    if (startModelParam === 'model_1') {
      currentTurn = 1;
    } else if (startModelParam === 'model_2') {
      currentTurn = 2;
    } else {
      currentTurn = Math.random() < 0.5 ? 1 : 2;
    }
  }

  $: canProceed = !isLoading && cooldownRemaining === 0;

  async function getResponse(model: string, history: HistoryEntry[]) {
    const response = await fetch('/api/debate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ theme, history, model })
    });

    const data = await response.json();
    
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Erro ao obter resposta');
    }

    return data.response;
  }

  function startCooldown() {
    cooldownRemaining = 7;
    if (cooldownInterval) clearInterval(cooldownInterval);
    
    cooldownInterval = setInterval(() => {
      cooldownRemaining--;
      if (cooldownRemaining <= 0) {
        cooldownRemaining = 0;
        if (cooldownInterval) {
          clearInterval(cooldownInterval);
          cooldownInterval = null;
        }
        
        if (autoPlay && !isLoading) {
          autoPlayTimeout = setTimeout(() => {
            if (autoPlay && canProceed) {
              nextMessage();
            }
          }, 100);
        }
      }
    }, 1000);
  }

  async function nextMessage() {
    if (!canProceed || !model1Value || !model2Value) return;

    isLoading = true;

    try {
      if (currentTurn === 1) {
        const response = await getResponse(model1Value, ai1History);
        
        messages = [...messages, { text: response, isRight: false, aiNumber: 1 }];
        
        ai2History = [...ai2History, { role: 'user', parts: [{ text: response }] }];
        
        currentTurn = 2;
      } else {
        const response = await getResponse(model2Value, ai2History);
        
        messages = [...messages, { text: response, isRight: true, aiNumber: 2 }];
        
        ai1History = [...ai1History, { role: 'user', parts: [{ text: response }] }];
        
        currentTurn = 1;
      }

      startCooldown();
    } catch (err: any) {
      messages = [...messages, { text: err.message, isRight: false, aiNumber: 1, isError: true }];
      autoPlay = false;
    } finally {
      isLoading = false;
    }
  }

  function toggleAutoPlay() {
    autoPlay = !autoPlay;
    
    if (autoPlay && canProceed) {
      nextMessage();
    }
    
    if (!autoPlay && autoPlayTimeout) {
      clearTimeout(autoPlayTimeout);
      autoPlayTimeout = null;
    }
  }

  function goBack() {
    cleanup();
    goto('/');
  }

  function cleanup() {
    if (cooldownInterval) clearInterval(cooldownInterval);
    if (autoPlayTimeout) clearTimeout(autoPlayTimeout);
  }

  onDestroy(cleanup);

  let messagesContainer: HTMLElement;
  $: if (browser && messagesContainer && messages.length > 0) {
    setTimeout(() => {
      messagesContainer?.scrollTo(0, messagesContainer.scrollHeight);
    }, 100);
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
    <span class="text-lg text-center">
      <span class="text-zinc-400 font-semibold">{model1Label}</span> e 
      <span class="text-zinc-400 font-semibold">{model2Label}</span> conversam sobre "{theme}"
    </span>

    <section 
      bind:this={messagesContainer}
      class="w-full flex-1 min-h-0 overflow-y-auto p-3 rounded-xl bg-zinc-900 border border-zinc-700 flex flex-col gap-3"
    >
      {#if messages.length === 0 && !isLoading}
        <div class="flex-1 flex items-center justify-center text-zinc-500 text-center">
          Clique em "Próximo" para iniciar a conversa
        </div>
      {/if}

      {#each messages as message}
        {#if message.isError}
          <div class="w-fit max-w-[80%] bg-red-900 border border-red-700 text-red-200 text-base px-3 py-2 rounded-lg mx-auto text-center">
            {message.text}
          </div>
        {:else if message.isRight}
          <span class="text-sm text-right">{model2Label}</span>
          <div class="w-fit max-w-[60%] bg-blue-400 text-black text-base px-2.5 py-1.5 rounded-lg rounded-br-none ml-auto break-words">
            {message.text}
          </div>
        {:else}
          <span class="text-sm">{model1Label}</span>
          <div class="w-fit max-w-[60%] bg-green-600 text-white text-base px-2.5 py-1.5 rounded-lg rounded-tl-none break-words">
            {message.text}
          </div>
        {/if}
      {/each}

      {#if isLoading}
        {#if currentTurn === 2}
          <div class="w-fit max-w-[60%] bg-blue-400 text-black text-base px-2.5 py-1.5 rounded-lg rounded-br-none ml-auto animate-pulse">
            ...
          </div>
        {:else}
          <div class="w-fit max-w-[60%] bg-green-600 text-white text-base px-2.5 py-1.5 rounded-lg rounded-tl-none animate-pulse">
            ...
          </div>
        {/if}
      {/if}
    </section>

    <div class="w-full flex gap-3">
      <button
        class="flex-1 py-3 px-6 rounded-lg font-semibold transition-colors {canProceed 
          ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer' 
          : 'bg-zinc-700 cursor-not-allowed text-zinc-400'}"
        on:click={nextMessage}
        disabled={!canProceed || autoPlay}
      >
        {#if isLoading}
          Aguardando resposta...
        {:else if cooldownRemaining > 0}
          Aguarde {cooldownRemaining}s
        {:else}
          Próximo
        {/if}
      </button>

      <button
        class="py-3 px-4 rounded-lg font-semibold transition-colors {autoPlay 
          ? 'bg-red-600 hover:bg-red-700' 
          : 'bg-green-600 hover:bg-green-700'} cursor-pointer"
        on:click={toggleAutoPlay}
        title={autoPlay ? 'Parar automático' : 'Iniciar automático'}
      >
        {#if autoPlay}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        {:else}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5,3 19,12 5,21" />
          </svg>
        {/if}
      </button>
    </div>
  {/if}
</main>
