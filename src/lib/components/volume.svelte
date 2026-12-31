<script lang="ts">
  import Volume2 from '@lucide/svelte/icons/volume-2'
  import VolumeX from '@lucide/svelte/icons/volume-x'

  interface Props {
    label: string
    /** From 0, which is silent, to 100 */
    value: number
    /** With every move of the slider */
    oninput: (value: number) => void
    /** Once the slider is let go */
    onchange?: () => void
  }
  let { label, value, oninput, onchange }: Props = $props()
</script>

<label class="flex flex-col gap-2.5">
  <span class="font-display text-2xl font-extrabold">{label}</span>
  <span class="flex items-center gap-3">
    <VolumeX class="size-7 shrink-0" />
    <input
      type="range"
      min="0"
      max="100"
      step="5"
      {value}
      style:--filled="{value}%"
      oninput={(event) => oninput(event.currentTarget.valueAsNumber)}
      {onchange}
    />
    <Volume2 class="size-7 shrink-0" />
  </span>
</label>

<style>
  input {
    --thumb: 2.5rem;
    appearance: none;
    flex: 1;
    min-width: 0;
    height: 3.5rem;
    background: none;
    cursor: pointer;
  }

  input:focus-visible {
    outline: 4px solid var(--ring);
    outline-offset: 2px;
    border-radius: 1rem;
  }

  /* Browsers drop a rule with a selector they do not know, so each has a rule of its own */
  input::-webkit-slider-runnable-track {
    height: 1rem;
    border: 2px solid var(--foreground);
    border-radius: 1rem;
    background: linear-gradient(to right, var(--primary) var(--filled), var(--card) var(--filled));
  }
  input::-moz-range-track {
    box-sizing: border-box;
    height: 1rem;
    border: 2px solid var(--foreground);
    border-radius: 1rem;
    background: linear-gradient(to right, var(--primary) var(--filled), var(--card) var(--filled));
  }

  input::-webkit-slider-thumb {
    appearance: none;
    width: var(--thumb);
    height: var(--thumb);
    /* Centred on the track, inside its border */
    margin-top: calc((1rem - 4px - var(--thumb)) / 2);
    border: 2px solid var(--foreground);
    border-radius: 50%;
    background: var(--primary);
  }
  input::-moz-range-thumb {
    box-sizing: border-box;
    width: var(--thumb);
    height: var(--thumb);
    border: 2px solid var(--foreground);
    border-radius: 50%;
    background: var(--primary);
  }
</style>
