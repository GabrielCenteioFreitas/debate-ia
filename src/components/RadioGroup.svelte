<script lang="ts">
  export let label: string = ''
  export let name: string = ''
  export let options: Array<{ id: string; value: string; label: string; checked?: boolean }> = []
  export let value: string = ''
</script>

<section class="w-full flex flex-col gap-2">
  <span class="font-semibold text-lg">{label}</span>
  <div class="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700">
    {#each options as option}
      <div class="flex items-center gap-2">
        <input
          type="radio"
          id={option.id}
          {name}
          value={option.value}
          bind:group={value}
          class="w-4 h-4 accent-black cursor-pointer"
          checked={option.checked}
        />
        <label for={option.id} class="cursor-pointer">{option.label}</label>
      </div>
    {/each}
  </div>
</section>
