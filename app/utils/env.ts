const PLACEHOLDER_ENV_VALUES = new Set(["FILL_ME_IN"]);

export function getConfiguredEnv(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed || PLACEHOLDER_ENV_VALUES.has(trimmed)) {
    return undefined;
  }
  return trimmed;
}

export function missingEnvMessage(name: string): string {
  return `${name} is required. Set it in .env.local; placeholder values like FILL_ME_IN are ignored.`;
}
