<script>
  import { goto } from '$app/navigation';
  import ModelSelect from '../components/ModelSelect.svelte';
  import RadioGroup from '../components/RadioGroup.svelte';
  import TextInput from '../components/TextInput.svelte';
  import { modelOptions } from '$lib/models';

  let model1 = 'gemini-2.5-flash'
  let model2 = 'gemini-2.5-flash'
  let startModel = 'random_model'
  let theme = ''

  const startModelOptions = [
    { id: 'model1', value: 'model_1', label: 'Modelo 1', checked: false },
    { id: 'model2', value: 'model_2', label: 'Modelo 2', checked: false },
    { id: 'random', value: 'random_model', label: 'Aleatório', checked: true },
  ]

  function startDebate() {
    const params = new URLSearchParams({
      model1,
      model2,
      startModel,
      theme,
    });
    goto(`/chat?${params.toString()}`);
  }
</script>

<main class="h-dvh w-full max-w-xl mx-auto flex flex-col items-center justify-start gap-6 px-4 py-8">
  <h1 class="font-bold text-4xl">
    Debate de IA
  </h1>

  <section class="w-full flex items-center justify-between gap-4">
    <ModelSelect label="Modelo 1" bind:value={model1} options={modelOptions} align="left" />
    <ModelSelect label="Modelo 2" bind:value={model2} options={modelOptions} align="right" />
  </section>

  <RadioGroup
    label="Escolha um modelo para iniciar a conversa"
    name="start_model"
    bind:value={startModel}
    options={startModelOptions}
  />

  <TextInput
    label="Tema do debate"
    name="theme"
    placeholder="Insira o tema..."
    bind:value={theme}
  />

  <button
    class="bg-blue-600 hover:bg-blue-700 rounded-lg text-xl font-bold w-full py-2 cursor-pointer transition-colors disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
    disabled={theme.length <= 5}
    on:click={startDebate}
  >
    Iniciar Debate
  </button>
</main>
