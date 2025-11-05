export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    console.log('🚀 Server instrumentation initialized');
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    console.log('⚡ Edge instrumentation initialized');
  }
}

