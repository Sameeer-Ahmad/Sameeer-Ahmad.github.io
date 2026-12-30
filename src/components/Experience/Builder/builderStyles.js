export const iconSize = "size-5 stroke-[1.6]";

export const fieldLabel = "text-sm font-medium text-soft";

export const textField =
  "mt-1.5 block w-full rounded-[9px] border border-edge bg-white px-3 text-md text-ink";

export const solidButton =
  "min-h-11 rounded-[9px] bg-ink px-5.5 text-center font-semibold text-white enabled:hover:bg-sun enabled:hover:text-ink disabled:opacity-45";

export const segments = "flex rounded-[10px] bg-ground p-[3px]";

export const segment =
  "grid h-[38px] flex-1 place-items-center rounded-lg text-sm font-semibold text-soft hover:text-ink aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-[0_1px_4px_rgb(0_0_0/0.16)]";

export const pickable =
  "shadow-[inset_0_0_0_1px_#d6d6d2] aria-pressed:shadow-[inset_0_0_0_2px_theme(colors.ink)]";

export const choice = `group grid h-10.5 flex-1 place-items-center rounded-[9px] ${pickable}`;

export const choiceIcon = `${iconSize} opacity-50 group-aria-pressed:opacity-100`;

export const thumb =
  "grid overflow-hidden rounded-lg bg-white text-start [container-type:inline-size]";
