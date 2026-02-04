import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: [
        ['text', { maxCols: 120 }],
        'json',
        'html'
      ],
      all: true,
      reportOnFailure: true,
      exclude: [
        'node_modules/',
        'dist/',
        '**/*.test.ts',
        '**/*.spec.ts',
        '**/mocks/**',
        '**/helpers/**',
        'prisma/**',
        'src/server.ts',
        'src/infrastructure/**',
        'src/presentation/**',
        'src/application/dtos/**',
        'src/application/ports/**',
        'src/domain/repositories/**',
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
});
