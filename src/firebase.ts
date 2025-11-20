
// Configurar Google Auth Provider sin Dynamic Links
export const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: 'select_account'
});

// Configurar dominio autorizado
auth.useDeviceLanguage();