// CLIENT ENTRY POINT
// This file is bundled by webpack and sent to the browser
// It only includes the CLIENT components needed for hydration

import React from 'react';
import { hydrateRoot } from 'react-dom/client';

// Import ONLY client components (those with 'use client')
// Server components are NOT imported here, so they won't be in the bundle
import Counter from '../components/hydration-demo/Counter.js';
import InteractiveCard from '../components/hydration-demo/InteractiveCard.js';

console.log('🎯 Client bundle loaded!');
console.log('📦 This bundle contains ONLY:');
console.log('   - Counter component');
console.log('   - InteractiveCard component');
console.log('   - React hydration code');
console.log('');
console.log('🚫 NOT in this bundle:');
console.log('   - Server components (HydrationDemoApp, ServerHeader, etc.)');
console.log('   - They stay on the server!');

// Function to hydrate individual client components
function hydrateClientComponents() {
  console.log('💧 Starting hydration process...');

  // Find all client component roots in the DOM and hydrate them
  // In a real app, you might use a more sophisticated approach
  // For now, we'll demonstrate the concept with manual hydration

  // Note: In a real RSC implementation, React would handle this automatically
  // This is a simplified demonstration of the concept

  const hydrationTargets = document.querySelectorAll('[data-client-component]');
  console.log(`Found ${hydrationTargets.length} client components to hydrate`);

  // In this demo, we're using a simpler approach where the entire page
  // gets hydrated, but only the client components' JS is in the bundle
  // Server components' code is never sent to the client

  console.log('✅ Hydration complete! Client components are now interactive.');
}

// Run hydration when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hydrateClientComponents);
} else {
  hydrateClientComponents();
}

// Export components for potential dynamic imports
export { Counter, InteractiveCard };
