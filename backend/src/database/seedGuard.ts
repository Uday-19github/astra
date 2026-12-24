// Destructive fixture loaders may only target an explicitly named disposable local DB.
export function checkSeedTarget(uri: string) {
  if (process.env.NODE_ENV === 'production' || process.env.ALLOW_LOCAL_RESEED !== 'yes' ||
      !/^mongodb:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/techvistar_(test|dev|audit)$/.test(uri)) {
    throw new Error('Reseeding requires an explicitly enabled local disposable database');
  }
}
