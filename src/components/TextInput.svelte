<script lang="ts">
  export let label: string = '';
  export let placeholder: string = '';
  export let name: string = '';
  export let value: string = '';
</script>

<section class="w-full flex flex-col gap-2">
  <label class="font-semibold text-lg" for={name}>
    {label}
  </label>
  <input
    {name}
    type="text"
    {placeholder}
    bind:value
    class="px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700"
  />
  <span class="text-sm text-zinc-400 leading-none">
    Mínimo de 6 caracteres
  </span>
</section>
