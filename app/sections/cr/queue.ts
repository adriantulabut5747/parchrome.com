// The Elixir Trainer's order of questions. The first card is the one on the table.
/** Right: the card is done. Wrong: it comes back after three others. */
export const after = (queue: number[], right: boolean): number[] => {
  const [now, ...rest] = queue;
  return right ? rest : [...rest.slice(0, 3), now, ...rest.slice(3)];
};
