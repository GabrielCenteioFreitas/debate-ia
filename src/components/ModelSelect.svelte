<script lang="ts">
  export let label: string = ''
  export let value: string = ''
  export let options: Array<{ value: string; label: string }> = []
  export let align: 'left' | 'right' = 'left'
</script>

<div class="flex-1 flex flex-col gap-2">
  <span class="font-semibold text-lg" class:text-right={align === 'right'}>
    {label}
  </span>
  <div class="relative flex-1">
    <select
      bind:value
      class="w-full appearance-none px-3 py-2 pr-10 rounded-lg bg-zinc-900 border border-zinc-700 cursor-pointer hover:border-zinc-600 transition-colors"
    >
      {#each options as option}
        <option value={option.value}>{option.label}</option>
      {/each}
    </select>
    <div class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    </div>
  </div>
</div>
