<script>
  let count = 0

  function increment() {
    count += 1
  }
</script>

<main class="h-dvh w-full max-w-xl mx-auto flex flex-col items-center justify-start gap-6 px-4 py-8">
  <h1 class="font-bold text-4xl">
    Debate de IA
  </h1>

  <section class="w-full flex items-center justify-between gap-4">
    <div class="flex-1 flex flex-col gap-2">
      <span class="font-semibold text-lg">Modelo 1</span>
      <div class="relative flex-1">
        <select class="w-full appearance-none px-3 py-2 pr-10 rounded-lg bg-zinc-900 border border-zinc-700 cursor-pointer hover:border-zinc-600 transition-colors">
          <option value="">Model 1</option>
          <option value="">Model 2</option>
          <option value="">Model 3</option>
        </select>
        <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
      </div>
    </div>
    
    <div class="flex-1 flex flex-col gap-2">
      <span class="text-right font-semibold text-lg">Modelo 2</span>
      <div class="relative flex-1">
        <select class="w-full appearance-none px-3 py-2 pr-10 rounded-lg bg-zinc-900 border border-zinc-700 cursor-pointer hover:border-zinc-600 transition-colors">
          <option value="">Model 1</option>
          <option value="">Model 2</option>
          <option value="">Model 3</option>
        </select>
        <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
      </div>
    </div>
  </section>

  <section class="w-full flex flex-col gap-2">
    <span class="font-semibold text-lg">Escolha um modelo para iniciar a conversa</span>
    <div class="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700">
      <div class="flex items-center gap-2">
        <input type="radio" id="model1" name="start_model" value="model_1" class="w-4 h-4 accent-black cursor-pointer">
        <label for="model1" class="cursor-pointer">Modelo 1</label>
      </div>
      <div class="flex items-center gap-2">
        <input type="radio" id="model2" name="start_model" value="model_2" class="w-4 h-4 accent-black cursor-pointer">
        <label for="model2" class="cursor-pointer">Modelo 2</label>
      </div>
      <div class="flex items-center gap-2">
        <input type="radio" id="random" name="start_model" value="random_model" class="w-4 h-4 accent-black cursor-pointer" checked>
        <label for="random" class="cursor-pointer">Aleatório</label>
      </div>
    </div>
  </section>

  <section class="w-full flex flex-col gap-2">
    <label class="font-semibold text-lg" for="theme">Tema do debate</label>
    <input name="theme" type="text" placeholder="Insira o tema..." class="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700">
  </section>

  <button class="bg-zinc-100 text-zinc-900 rounded-lg text-2xl font-bold w-full py-2 cursor-pointer hover:bg-white transition-colors disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500" disabled>
    Iniciar Debate
  </button>
</main>
