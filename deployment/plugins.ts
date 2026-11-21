import { reactRouter } from '@react-router/dev/vite';
import { oxygen } from '@shopify/mini-oxygen/vite';
import type { PluginOption } from 'vite';

/**
 * Deployment-boundary plugin list.
 *
 * MiniOxygen's plugin only emulates a Web-standard Workers runtime locally;
 * no app module imports Oxygen types or APIs. Swapping to Cloudflare Workers
 * later means changing this file (and adding deployment/cloudflare.ts), not
 * application code.
 */
export function deploymentPlugins(): PluginOption[] {
  return [...oxygen(), reactRouter()];
}
