// Service Worker Debug Utilities
export const swDebug = {
  // Check if service worker is supported
  isSupported: () => {
    return 'serviceWorker' in navigator;
  },

  // Get current service worker registration
  getRegistration: async () => {
    if (!swDebug.isSupported()) {
      return null;
    }
    return await navigator.serviceWorker.getRegistration();
  },

  // Check service worker status
  getStatus: async () => {
    const registration = await swDebug.getRegistration();
    if (!registration) {
      return 'No registration found';
    }

    if (registration.installing) {
      return 'Installing';
    } else if (registration.waiting) {
      return 'Waiting';
    } else if (registration.active) {
      return 'Active';
    } else {
      return 'Unknown';
    }
  },

  // Unregister all service workers
  unregisterAll: async () => {
    if (!swDebug.isSupported()) {
      return false;
    }

    const registrations = await navigator.serviceWorker.getRegistrations();
    for (let registration of registrations) {
      await registration.unregister();
    }
    return true;
  },

  // Log service worker info
  logInfo: async () => {
    console.log('Service Worker Debug Info:');
    console.log('Supported:', swDebug.isSupported());
    console.log('Status:', await swDebug.getStatus());
    
    const registration = await swDebug.getRegistration();
    if (registration) {
      console.log('Registration:', registration);
    }
  }
};

export default swDebug;





