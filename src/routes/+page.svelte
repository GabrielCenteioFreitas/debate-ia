<script>
  import ModelSelect from '../components/ModelSelect.svelte';
  import RadioGroup from '../components/RadioGroup.svelte';
  import TextInput from '../components/TextInput.svelte';

  let model1 = 'gemini-3-pro-preview'
  let model2 = 'gemini-3-pro-preview'
  let startModel = 'random_model'
  let theme = ''

  const modelOptions = [
    { value: 'gemini-3-pro-preview', label: 'Gemini 3 Pro' },
    { value: 'gemini-3-flash-preview', label: 'Gemini 3 Flash' },
    { value: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
    { value: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash Lite' },
    { value: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro' },
    { value: 'gemini-2.0-flash', label: 'Gemini 2 Flash' },
    { value: 'gemini-2.0-flash-lite', label: 'Gemini 2 Flash Lite' },
  ]

  const startModelOptions = [
    { id: 'model1', value: 'model_1', label: 'Modelo 1', checked: false },
    { id: 'model2', value: 'model_2', label: 'Modelo 2', checked: false },
    { id: 'random', value: 'random_model', label: 'Aleatório', checked: true },
  ]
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
    class="bg-zinc-100 text-zinc-900 rounded-lg text-xl font-bold w-full py-2 cursor-pointer hover:bg-white transition-colors disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
    disabled={theme.length <= 5}
  >
    Iniciar Debate
  </button>
</main>
