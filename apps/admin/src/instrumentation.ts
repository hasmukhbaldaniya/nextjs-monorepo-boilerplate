export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    // Server-side instrumentation
    console.log('🚀 Server instrumentation initialized');
    
    // Add your server-side monitoring here
    // Example: Sentry, OpenTelemetry, etc.
  }

  if (process.env.NEXT_RUNTIME === 'edge') {
    // Edge runtime instrumentation
    console.log('⚡ Edge instrumentation initialized');
  }
}

export async function onRequestError(
  err: Error,
  request: {
    path: string;
    method: string;
    headers: Headers;
  }
) {
  console.error('Request error:', {
    error: err.message,
    path: request.path,
    method: request.method,
  });

  // Send to error tracking service
  // Example: Sentry.captureException(err);
}

